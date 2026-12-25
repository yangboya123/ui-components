"use client";
import { useState } from "react";
export interface ActivityDay { date: string; count: number; }
export interface ActivityHeatmapProps { days: ActivityDay[]; onSelect?: (day:ActivityDay)=>void; className?: string; }
export function ActivityHeatmap({days,onSelect,className=""}:ActivityHeatmapProps){
 const [chosen,setChosen]=useState<string|null>(null);
 const max=Math.max(1,...days.map(d=>Math.max(0,d.count)));
 const selected=days.find(d=>d.date===chosen);
 const colors=["bg-slate-100","bg-emerald-100","bg-emerald-300","bg-emerald-500","bg-emerald-800"];
 return <section aria-label="Activity heatmap" className={`w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm ${className}`}>
 <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-semibold">Activity</h3><p className="text-xs text-slate-500">{days.length} days of activity</p></div><span className="rounded-lg bg-emerald-50 px-3 py-2 font-semibold text-emerald-800">{days.reduce((s,d)=>s+Math.max(0,d.count),0)} events</span></div>
 <div className="mt-5 grid grid-flow-row grid-cols-7 gap-1.5 sm:gap-2">{days.map(d=>{const level=d.count>0?Math.min(4,Math.ceil(d.count/max*4)):0;return <button type="button" key={d.date} title={d.date+": "+d.count+" events"} aria-label={d.date+": "+d.count+" events"} aria-pressed={chosen===d.date} onClick={()=>{setChosen(d.date);onSelect?.(d)}} className={`aspect-square rounded-md transition-transform hover:scale-110 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${colors[level]} ${chosen===d.date?"ring-2 ring-indigo-600 ring-offset-2":""}`}/>})}</div>
 <div className="mt-4 flex items-center justify-between gap-2 text-xs text-slate-500"><span>Less</span><div className="flex gap-1">{colors.map(c=><span key={c} className={`size-4 rounded-sm ${c}`}/>)}</div><span>More</span></div>
 <p role="status" className="mt-3 text-sm font-medium">{selected?selected.date+" · "+selected.count+" events":"Select a day for details"}</p>
 </section>;
}
export default ActivityHeatmap;
