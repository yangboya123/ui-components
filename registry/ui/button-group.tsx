"use client";
import type { ReactNode } from "react";
export interface ButtonGroupItem { id:string; label:ReactNode; disabled?:boolean }
export interface ButtonGroupProps { label:string; items:ButtonGroupItem[]; orientation?:"horizontal"|"vertical"; onAction?:(id:string)=>void }
export function ButtonGroup({label,items,orientation="horizontal",onAction}:ButtonGroupProps){
 const vertical=orientation==="vertical";
 return <div role="group" aria-label={label} className={"inline-flex max-w-full rounded-lg border border-slate-300 bg-white "+(vertical?"flex-col divide-y":"flex-wrap divide-x")+" divide-slate-300"}>{items.map(item=><button key={item.id} type="button" disabled={item.disabled} onClick={()=>onAction?.(item.id)} className="relative min-w-0 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:opacity-50">{item.label}</button>)}</div>
}
