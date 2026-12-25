"use client";
import { useState } from "react";
export interface MultiSelectOption { value: string; label: string; disabled?: boolean; }
export interface MultiSelectProps {
  label: string;
  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  className?: string;
}
export function MultiSelect({label,options,value,defaultValue=[],onValueChange,className=""}:MultiSelectProps){
  const [internal,setInternal]=useState(defaultValue),[query,setQuery]=useState("");
  const selected=value??internal;
  function toggle(id:string){const option=options.find(o=>o.value===id);if(!option||option.disabled)return;const next=selected.includes(id)?selected.filter(x=>x!==id):[...selected,id];if(value===undefined)setInternal(next);onValueChange?.(next);}
  const visible=options.filter(x=>x.label.toLowerCase().includes(query.toLowerCase()));
  return <fieldset className={`w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm ${className}`}><legend className="px-2 text-sm font-semibold">{label}</legend>
    <div className="flex flex-wrap gap-2 pb-3">{options.filter(o=>selected.includes(o.value)).map(o=><button type="button" key={o.value} disabled={o.disabled} aria-label={"Remove "+o.label} onClick={()=>toggle(o.value)} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-800 disabled:opacity-60">{o.label} <span aria-hidden="true">×</span></button>)}{!selected.length&&<span className="text-xs text-slate-500">No selection</span>}</div>
    <input aria-label={"Search "+label} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Filter options…" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"/>
    <div className="mt-2 max-h-52 overflow-auto space-y-1">{visible.map(o=><label key={o.value} className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-slate-50"><input type="checkbox" checked={selected.includes(o.value)} disabled={o.disabled} onChange={()=>toggle(o.value)}/>{o.label}</label>)}{!visible.length&&<p className="p-3 text-sm text-slate-500">No matching options</p>}</div><p role="status" className="mt-3 border-t border-slate-100 pt-2 text-xs text-slate-500">{selected.length} selected</p>
  </fieldset>;
}
export default MultiSelect;
