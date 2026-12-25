"use client";
import { useId } from "react";
export interface DateRangeValue { start: string; end: string; }
export interface DateRangeProps { value: DateRangeValue; onChange: (value: DateRangeValue) => void; min?: string; max?: string; className?: string; }
export function DateRange({value,onChange,min,max,className=""}:DateRangeProps){
 const id=useId();
 return <section aria-label="Date range" className={`w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm ${className}`}>
 <div className="flex items-center justify-between"><h3 className="font-semibold">Reporting period</h3><button type="button" onClick={()=>onChange({start:"",end:""})} className="text-xs font-medium text-indigo-700">Clear</button></div>
 <div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="min-w-0"><label htmlFor={id+"-start"} className="mb-1 block text-xs font-semibold text-slate-600">Start date</label><input id={id+"-start"} type="date" min={min} max={value.end||max} value={value.start} onChange={e=>onChange({start:e.target.value,end:value.end&&e.target.value>value.end?"":value.end})} className="w-full min-w-0 rounded-lg border border-slate-300 p-2 text-sm"/></div><div className="min-w-0"><label htmlFor={id+"-end"} className="mb-1 block text-xs font-semibold text-slate-600">End date</label><input id={id+"-end"} type="date" min={value.start||min} max={max} value={value.end} onChange={e=>onChange({end:e.target.value,start:value.start&&e.target.value<value.start?"":value.start})} className="w-full min-w-0 rounded-lg border border-slate-300 p-2 text-sm"/></div></div>
 <p role="status" className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">{value.start&&value.end?value.start+" — "+value.end:"Select a start and end date"}</p>
 </section>;
}
export default DateRange;
