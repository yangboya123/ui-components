"use client";

import { useState } from "react";

const steps = [
  ["Gathering sources", "12 documents indexed and ranked", "8.2s", "done"],
  ["Extracting key findings", "Comparing evidence across 4 themes", "Running", "active"],
  ["Drafting synthesis", "Waiting for previous step", "Queued", "pending"],
  ["Review and deliver", "Quality check and final output", "Queued", "pending"],
];

export default function WorkflowRunMonitor() {
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState("Running · 2 of 4 steps");
  return <section className="mx-auto max-w-lg rounded-[20px] border border-[#292d34] bg-[#101216] p-5 text-slate-100 shadow-2xl">
    <header className="flex items-center justify-between"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-950 text-emerald-300">⟳</span><div><b className="block text-sm">Research synthesis</b><small className="text-xs text-slate-500">Run #2048 · Started just now</small></div></div><div className="flex gap-2"><button onClick={()=>{setPaused(!paused);setStatus(paused?"Running · 2 of 4 steps":"Paused")}} className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-[10px]">{paused?"▶ Resume":"Ⅱ Pause"}</button><button onClick={()=>setStatus("Retry queued")} className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-[10px]">↻ Retry</button></div></header>
    <div className="my-5 h-1 overflow-hidden rounded bg-slate-800"><div className="h-full w-[68%] bg-gradient-to-r from-emerald-400 to-teal-200"/></div>
    <div>{steps.map(([title,detail,time,state],i)=><div key={title} className="relative grid min-h-[56px] grid-cols-[24px_1fr_auto] gap-3">{i<steps.length-1&&<i className="absolute bottom-0 left-[11px] top-6 w-px bg-slate-700"/>}<span className={state==="done"?"z-10 grid h-6 w-6 place-items-center rounded-full bg-emerald-950 text-[10px] text-emerald-300":state==="active"?"z-10 grid h-6 w-6 place-items-center rounded-full border border-emerald-400 bg-emerald-950 text-[10px] text-emerald-300":"z-10 grid h-6 w-6 place-items-center rounded-full border border-slate-700 bg-[#101216] text-[10px] text-slate-500"}>{state==="done"?"✓":state==="active"?"✳":i+1}</span><div><b className="text-xs font-medium">{title}</b><small className="mt-0.5 block text-[10px] text-slate-500">{detail}</small></div><span className="pt-1 text-[10px] text-slate-500">{time}</span></div>)}</div>
    <footer className="mt-2 flex justify-between border-t border-slate-800 pt-3 text-[10px]"><span className="text-emerald-200">{status}</span><span className="text-slate-500">Estimate 18 sec</span></footer>
  </section>;
}