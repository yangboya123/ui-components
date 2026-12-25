import type { ReactNode } from "react";
export interface CollapsibleProps { title:string; children:ReactNode; defaultOpen?:boolean; className?:string }
export function Collapsible({title,children,defaultOpen=false,className=""}:CollapsibleProps){
 return <details open={defaultOpen||undefined} className={"group w-full rounded-lg border border-slate-200 bg-white text-slate-900 "+className}><summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-indigo-600 [&::-webkit-details-marker]:hidden">{title}<span aria-hidden="true" className="transition-transform group-open:rotate-180 motion-reduce:transition-none">⌄</span></summary><div className="border-t border-slate-200 px-4 py-3 text-sm text-slate-700">{children}</div></details>
}
