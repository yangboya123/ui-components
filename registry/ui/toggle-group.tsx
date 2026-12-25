"use client";
import { useState } from "react";
export interface ToggleOption { value:string; label:string; disabled?:boolean }
export interface ToggleGroupProps { label:string; options:ToggleOption[]; value?:string[]; defaultValue?:string[]; multiple?:boolean; onValueChange?:(value:string[])=>void }
export function ToggleGroup({label,options,value,defaultValue=[],multiple=false,onValueChange}:ToggleGroupProps){
 const [local,setLocal]=useState(defaultValue),current=value??local;
 function change(v:string){const selected=current.includes(v),next=multiple?(selected?current.filter(x=>x!==v):[...current,v]):selected?[]:[v];if(value===undefined)setLocal(next);onValueChange?.(next)}
 return <div role="group" aria-label={label} className="inline-flex max-w-full flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">{options.map(option=><button key={option.value} type="button" aria-pressed={current.includes(option.value)} disabled={option.disabled} onClick={()=>change(option.value)} className={"rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:opacity-50 "+(current.includes(option.value)?"bg-white text-indigo-700 shadow-sm":"text-slate-700 hover:bg-white/70")}>{option.label}</button>)}</div>
}
