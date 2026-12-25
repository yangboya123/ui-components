"use client";
import { useState, useRef, useEffect, useId } from "react";
export interface MenuItem { id: string; label: string; shortcut?: string; disabled?: boolean; danger?: boolean }
export interface DropdownMenuProps { label: string; items: MenuItem[]; onSelect?: (id: string) => void }
export function DropdownMenu({label, items, onSelect}: DropdownMenuProps) {
  const [open,setOpen]=useState(false);
  const root=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null),menu=useRef<HTMLDivElement>(null);
  const id=useId();
  const buttons=()=>Array.from(menu.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")??[]);
  function close(restore=false){setOpen(false);if(restore)trigger.current?.focus()}
  useEffect(()=>{if(!open)return;buttons()[0]?.focus();const outside=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setOpen(false)};document.addEventListener("pointerdown",outside);return()=>document.removeEventListener("pointerdown",outside)},[open]);
  return <div ref={root} className="relative inline-block text-left" onBlur={e=>{if(open&&!e.currentTarget.contains(e.relatedTarget as Node|null))setOpen(false)}}>
    <button ref={trigger} type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={open?id:undefined} onClick={()=>setOpen(v=>!v)} onKeyDown={e=>{if(e.key==="ArrowDown"){e.preventDefault();setOpen(true);if(open)buttons()[0]?.focus()}}} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm focus-visible:outline-2 focus-visible:outline-indigo-600">{label}<span aria-hidden="true">⌄</span></button>
    {open&&<div id={id} ref={menu} role="menu" aria-label={label} className="absolute z-20 mt-1 min-w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-lg" onKeyDown={e=>{const list=buttons(),i=list.indexOf(document.activeElement as HTMLButtonElement);if(e.key==="Escape"){e.preventDefault();close(true)}else if(["ArrowDown","ArrowUp","Home","End"].includes(e.key)&&list.length){e.preventDefault();const next=e.key==="Home"?0:e.key==="End"?list.length-1:(i+(e.key==="ArrowDown"?1:-1)+list.length)%list.length;list[next]?.focus()}}}>
      {items.map(item=><button key={item.id} type="button" role="menuitem" tabIndex={-1} disabled={item.disabled} onClick={()=>{close(true);onSelect?.(item.id)}} className={"flex w-full items-center justify-between gap-4 rounded-md px-3 py-2 text-left text-sm focus:bg-indigo-50 focus:outline-none disabled:opacity-50 "+(item.danger?"text-red-700":"text-slate-800")}>{item.label}{item.shortcut&&<kbd className="text-xs text-slate-500">{item.shortcut}</kbd>}</button>)}
    </div>}
  </div>;
}
