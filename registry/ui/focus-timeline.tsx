"use client";

import { useState } from "react";

const phases = [
  { title: "Discover", start: 0, end: 18, description: "Collect context and set the direction." },
  { title: "Build", start: 18, end: 56, description: "Turn the idea into a working prototype." },
  { title: "Refine", start: 56, end: 82, description: "Review details and resolve friction." },
  { title: "Deliver", start: 82, end: 100, description: "Prepare the work for release." },
];

export interface FocusTimelineProps {
  initialValue?: number;
  onChange?: (value: number) => void;
  className?: string;
}

export function FocusTimeline({ initialValue = 38, onChange, className = "" }: FocusTimelineProps) {
  const [value, setValue] = useState(Math.max(0, Math.min(100, initialValue)));
  const phase = phases.find(p => value < p.end) ?? phases[3];
  function update(next: number) {
    setValue(next);
    onChange?.(next);
  }

  return (
    <section aria-label="Focus timeline" className={`mx-auto max-w-2xl rounded-[24px] bg-[#171927] p-5 text-[#f4f1ff] shadow-lg sm:p-6 ${className}`}>
      <header className="flex items-start justify-between gap-3">
        <div><p className="text-xs text-[#b2aaca]">Project progress</p><h2 className="mt-1 text-2xl font-medium tracking-tight">{phase.title}</h2></div>
        <strong className="font-mono text-4xl font-medium tracking-tighter text-[#e2caff]">{value}<span className="text-base">%</span></strong>
      </header>
      <p aria-live="polite" className="mt-2 text-xs text-[#b2aaca]">{phase.description}</p>
      <div aria-hidden="true" className="mt-6 flex h-14 items-end justify-between gap-[3px]">
        {Array.from({length: 48}, (_, i) => <span key={i} style={{ height: (24 + Math.round(65 * Math.abs(Math.sin(i * .41) * Math.cos(i * .17)))) + "%" }} className={`min-w-0 flex-1 rounded-full ${i / 47 * 100 <= value ? "bg-[#e2caff]" : "bg-[#39374d]"}`} />)}
      </div>
      <input aria-label="Project progress" aria-valuetext={value + "% · " + phase.title} type="range" min={0} max={100} value={value} onChange={e => update(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-[#e2caff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e2caff]" />
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {phases.map(item => <button key={item.title} type="button" aria-pressed={phase === item} onClick={() => update(item.start)} className={`rounded-lg border px-3 py-2 text-left text-xs transition focus-visible:outline focus-visible:outline-2 ${phase === item ? "border-[#e2caff] bg-[#353044] text-[#f4f1ff]" : "border-[#39374d] text-[#b2aaca] hover:border-[#a38bbf]"}`}>{item.title}</button>)}
      </div>
    </section>
  );
}

export default FocusTimeline;
