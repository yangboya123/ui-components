"use client";
import { useState, type ReactNode } from "react";
export interface SplitPaneProps { left: ReactNode; right: ReactNode; initialSize?: number; onSizeChange?: (size:number)=>void; className?: string; }
export function SplitPane({left,right,initialSize=50,onSizeChange,className=""}:SplitPaneProps){
 const [size,setSize]=useState(Math.max(20,Math.min(80,initialSize)));
 return <section aria-label="Resizable split pane" className={`w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm ${className}`}>
 <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">Workspace layout</h3><button type="button" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs" onClick={()=>{setSize(50);onSizeChange?.(50)}}>Reset</button></div>
 <label className="flex items-center gap-3 text-xs text-slate-600"><span>Pane width</span><input type="range" aria-label="Pane width" min={20} max={80} value={size} onChange={e=>{const n=Number(e.target.value);setSize(n);onSizeChange?.(n)}} className="min-w-0 flex-1 accent-indigo-600"/><span>{size}%</span></label>
 <div className="mt-4 flex min-h-40 flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 sm:flex-row"><div style={{flexGrow:size,flexBasis:0}} className="min-w-0 overflow-auto rounded-lg bg-white p-3">{left}</div><div aria-hidden="true" className="h-0.5 shrink-0 rounded bg-slate-200 sm:h-auto sm:w-1"/><div style={{flexGrow:100-size,flexBasis:0}} className="min-w-0 overflow-auto rounded-lg bg-slate-900 p-3 text-white">{right}</div></div>
 </section>;
}
export default SplitPane;
