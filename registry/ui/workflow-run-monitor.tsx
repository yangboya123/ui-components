"use client";

import { useState } from "react";

export type WorkflowStep = [title: string, detail: string, time: string];
const defaultSteps: WorkflowStep[] = [
  ["Gathering sources", "12 documents indexed and ranked", "8.2s"],
  ["Extracting key findings", "Comparing evidence across 4 themes", "Running"],
  ["Drafting synthesis", "Waiting for previous step", "Queued"],
  ["Review and deliver", "Quality check and final output", "Queued"],
];

export interface WorkflowRunMonitorProps {
  title?: string;
  runLabel?: string;
  steps?: WorkflowStep[];
  activeStep?: number;
  paused?: boolean;
  status?: string;
  estimate?: string;
  onPausedChange?: (paused: boolean) => void;
  onRetry?: () => void;
  className?: string;
}
export default function WorkflowRunMonitor({ title = "Research synthesis", runLabel = "Run #2048 · Local preview", steps = defaultSteps, activeStep: controlledStep, paused: controlledPaused, status: controlledStatus, estimate = "Estimate 18 sec", onPausedChange, onRetry, className = "" }: WorkflowRunMonitorProps) {
  const [internalPaused, setPaused] = useState(false);
  const [internalStep, setActiveStep] = useState(1);
  const [status, setStatus] = useState("Preview · 2 of 4 steps");
  const paused = controlledPaused ?? internalPaused;
  const activeStep = Math.max(0, Math.min(steps.length, controlledStep ?? internalStep));
  const progress = steps.length ? Math.min(100, ((activeStep + 1) / steps.length) * 100) : 0;

  function togglePause() {
    const next = !paused;
    if (controlledPaused === undefined) setPaused(next);
    onPausedChange?.(next);
    setStatus(next ? "Paused · preview state" : `Running · ${Math.min(activeStep + 1, steps.length)} of ${steps.length} steps`);
  }

  function retry() {
    if (onRetry) { onRetry(); return; }
    setPaused(false);
    setActiveStep(0);
    setStatus("Retry preview · backend is not connected");
  }

  return <section aria-label="Workflow run monitor" className={`mx-auto max-w-lg rounded-[20px] border border-[#292d34] bg-[#101216] p-5 text-slate-100 shadow-2xl ${className}`}>
    <header className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-950 text-emerald-300">⟳</span><div><b className="block text-sm">{title}</b><small className="text-xs text-slate-500">{runLabel}</small></div></div><div className="flex gap-2"><button type="button" aria-pressed={paused} onClick={togglePause} className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-[10px]">{paused ? "▶ Resume" : "Ⅱ Pause"}</button><button type="button" onClick={retry} className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-[10px]">↻ Retry</button></div></header>
    <div className="my-5 h-1 overflow-hidden rounded bg-slate-800" role="progressbar" aria-label="Workflow progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><div className="h-full bg-gradient-to-r from-emerald-400 to-teal-200 transition-all" style={{ width: `${progress}%` }} /></div>
    <ol className="m-0 list-none p-0">{steps.map(([title, detail, time], index) => {
      const state = index < activeStep ? "done" : index === activeStep ? "active" : "pending";
      return <li key={title} className="relative grid min-h-[56px] grid-cols-[24px_1fr_auto] gap-3">{index < steps.length - 1 && <i aria-hidden="true" className="absolute bottom-0 left-[11px] top-6 w-px bg-slate-700" />}<span aria-hidden="true" className={state === "done" ? "z-10 grid h-6 w-6 place-items-center rounded-full bg-emerald-950 text-[10px] text-emerald-300" : state === "active" ? "z-10 grid h-6 w-6 place-items-center rounded-full border border-emerald-400 bg-emerald-950 text-[10px] text-emerald-300" : "z-10 grid h-6 w-6 place-items-center rounded-full border border-slate-700 bg-[#101216] text-[10px] text-slate-500"}>{state === "done" ? "✓" : state === "active" ? "✳" : index + 1}</span><div><b className="text-xs font-medium">{title}</b><small className="mt-0.5 block text-[10px] text-slate-500">{detail}</small></div><span className="pt-1 text-[10px] text-slate-500">{time}</span></li>;
    })}</ol>
    <footer className="mt-2 flex justify-between border-t border-slate-800 pt-3 text-[10px]"><span className="text-emerald-200" role="status" aria-live="polite">{controlledStatus ?? status}</span><span className="text-slate-500">{estimate}</span></footer>
  </section>;
}
