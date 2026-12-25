import type { ReactNode } from "react";
export interface KbdProps { children:ReactNode; className?:string }
export function Kbd({children,className=""}:KbdProps){
 return <kbd className={"inline-flex min-h-6 min-w-6 items-center justify-center rounded-md border border-slate-300 border-b-2 bg-white px-1.5 font-mono text-xs font-medium text-slate-700 "+className}>{children}</kbd>
}
export function KbdGroup({children,label="Keyboard shortcut"}:{children:ReactNode;label?:string}){
 return <span role="group" aria-label={label} className="inline-flex flex-wrap items-center gap-1">{children}</span>
}
