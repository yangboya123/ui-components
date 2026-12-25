"use client";
import { useState, useRef, useEffect, useId, type ReactNode } from "react";
export interface PopoverProps { label: string; title: string; children: ReactNode }
export function Popover({label,title,children}:PopoverProps){
 const [open,setOpen]=useState(false), root=useRef<HTMLDivElement>(null), trigger=useRef<HTMLButtonElement>(null), panel=useRef<HTMLDivElement>(null);const id=useId();
 const close=(restore=false)=>{setOpen(false);if(restore)trigger.current?.focus()};
 useEffect(()=>{if(!open)return;panel.current?.focus();const handler=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setOpen(false)};document.addEventListener("pointerdown",handler);return()=>document.removeEventListener("pointerdown",handler)},[open]);
 return <div ref={root} className="relative w-full max-w-xs text-left" onKeyDown={e=>{if(e.key==="Escape"&&open){e.stopPropagation();close(true)}}} onBlur={e=>{if(open&&!e.currentTarget.contains(e.relatedTarget as Node|null))close()}}>
  <button ref={trigger} type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls={open?id:undefined} onClick={()=>setOpen(v=>!v)} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-600">{label}</button>
  {open&&<div ref={panel} tabIndex={-1} id={id} role="dialog" aria-label={title} className="absolute left-0 z-20 mt-2 w-full rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-lg focus:outline-2 focus:outline-indigo-600"><div className="mb-3 flex items-center justify-between gap-2"><h3 className="font-semibold">{title}</h3><button type="button" aria-label="Close popover" onClick={()=>close(true)} className="rounded px-2 py-1 text-slate-600 hover:bg-slate-100">×</button></div>{children}</div>}
 </div>
}
