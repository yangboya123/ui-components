"use client";

import { useState } from "react";

export interface OrbPresenceProps {
  name?: string;
  initialState?: "thinking" | "ready";
  className?: string;
}

export function OrbPresence({ name = "Aster", initialState = "thinking", className = "" }: OrbPresenceProps) {
  const [thinking, setThinking] = useState(initialState === "thinking");
  return (
    <section aria-label={name + " assistant status"} className={`relative isolate mx-auto max-w-md overflow-hidden rounded-[28px] border border-white/10 bg-[#10131d] px-6 py-7 text-white shadow-2xl ${className}`}>
      <style>{`@keyframes orb-breathe{0%,100%{transform:scale(.94);filter:hue-rotate(0deg)}50%{transform:scale(1.06);filter:hue-rotate(18deg)}}@keyframes orb-orbit{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.orb-presence-core,.orb-presence-ring{animation:none!important}}`}</style>
      <div className="flex items-center justify-between">
        <div><p className="text-sm font-semibold tracking-tight">{name}</p><p className="mt-1 text-xs text-slate-400">Private workspace</p></div>
        <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-xs text-slate-300"><i aria-hidden="true" className={`size-1.5 rounded-full ${thinking ? "bg-cyan-300 shadow-[0_0_10px_#67e8f9]" : "bg-emerald-300"}`} />{thinking ? "Working" : "Ready"}</span>
      </div>
      <div aria-hidden="true" className="relative mx-auto my-5 grid size-44 place-items-center">
        <div className="orb-presence-ring absolute inset-2 rounded-full border border-cyan-200/20" style={{ animation: "orb-orbit 18s linear infinite" }} />
        <div className="absolute inset-5 rounded-full bg-cyan-400/10 blur-2xl" />
        <div className="orb-presence-core relative size-28 rounded-[40%_60%_55%_45%/44%_42%_58%_56%] bg-[radial-gradient(circle_at_32%_26%,#f0feff_0%,#7ee7ff_7%,#9c8cff_26%,#6444b6_52%,#1f2445_78%)] shadow-[inset_-12px_-16px_28px_#080b18,inset_8px_8px_20px_#ffffff55,0_0_55px_#7368ff55]" style={{ animation: thinking ? "orb-breathe 4s ease-in-out infinite" : "orb-breathe 7s ease-in-out infinite" }} />
      </div>
      <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4">
        <div aria-live="polite"><p className="text-sm font-medium">{thinking ? "Thinking through your request" : "Ready when you are"}</p><p className="mt-1 text-xs text-slate-400">Your conversation stays in this workspace.</p></div>
        <button type="button" aria-pressed={thinking} onClick={() => setThinking(value => !value)} className="shrink-0 rounded-full bg-white px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10131d]">{thinking ? "Pause" : "Resume"}</button>
      </div>
    </section>
  );
}

export default OrbPresence;
