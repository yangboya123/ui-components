"use client";
import {useRef,useId,type ReactNode} from "react";
export interface SheetProps { label:string; title:string; children:ReactNode; side?:"left"|"right"; onOpenChange?:(open:boolean)=>void }
export function Sheet({label,title,children,side="right",onOpenChange}:SheetProps){
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null);const id=useId();
 return <><button ref={trigger} type="button" onClick={()=>{dialog.current?.showModal();onOpenChange?.(true)}} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-indigo-600">{label}</button>
 <dialog ref={dialog} aria-labelledby={id} onClose={()=>{onOpenChange?.(false);trigger.current?.focus()}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close()}}} className={"fixed top-0 bottom-0 m-0 h-dvh max-h-none w-[min(23rem,92vw)] max-w-none border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl backdrop:bg-slate-950/50 "+(side==="left"?"left-0":"left-auto right-0")}>
 <header className="mb-5 flex items-center justify-between gap-3"><h2 id={id} className="text-lg font-semibold">{title}</h2><button type="button" aria-label="Close sheet" onClick={()=>dialog.current?.close()} className="rounded-md border border-slate-200 px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600">Close</button></header>{children}</dialog></>
}
