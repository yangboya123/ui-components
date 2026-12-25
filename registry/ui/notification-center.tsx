"use client";
import { useState } from "react";
export interface NotificationItem { id: string; title: string; detail: string; time: string; read: boolean; tone?: "update"|"success"|"warning"; }
export interface NotificationCenterProps { items: NotificationItem[]; onChange?: (items: NotificationItem[]) => void; className?: string; }
export function NotificationCenter({items,onChange,className=""}:NotificationCenterProps){
 const [only,setOnly]=useState(false);
 const unread=items.filter(x=>!x.read).length;
 const visible=only?items.filter(x=>!x.read):items;
 return <section aria-label="Notification center" className={`w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm ${className}`}>
  <header className="flex items-center justify-between gap-2 border-b border-slate-100 p-4"><div><h3 className="font-semibold">Inbox <span className="ml-1 rounded-full bg-indigo-100 px-2 py-1 text-xs text-indigo-800">{unread}</span></h3><p className="text-xs text-slate-500">Stay up to date</p></div><button type="button" onClick={()=>onChange?.(items.map(x=>({...x,read:true})))} disabled={!unread||!onChange} className="text-xs font-semibold text-indigo-700 disabled:opacity-40">Mark all read</button></header>
  <div className="flex gap-2 p-3"><button type="button" aria-pressed={!only} onClick={()=>setOnly(false)} className={`rounded-lg px-3 py-1.5 text-xs font-medium ${!only?"bg-slate-900 text-white":"bg-slate-100"}`}>All</button><button type="button" aria-pressed={only} onClick={()=>setOnly(true)} className={`rounded-lg px-3 py-1.5 text-xs font-medium ${only?"bg-slate-900 text-white":"bg-slate-100"}`}>Unread</button></div>
  <ul>{visible.map(item=><li key={item.id} className="flex gap-3 border-t border-slate-100 p-4"><span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded-xl ${item.tone==="success"?"bg-emerald-100 text-emerald-700":item.tone==="warning"?"bg-amber-100 text-amber-800":"bg-indigo-100 text-indigo-700"}`}>{item.tone==="success"?"✓":item.tone==="warning"?"!":"↗"}</span><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{item.title}{!item.read&&<span className="ml-2 inline-block size-2 rounded-full bg-indigo-500"/>}</p><p className="break-words text-xs leading-5 text-slate-600">{item.detail}</p><div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-500">{item.time}{!item.read&&onChange&&<button type="button" className="text-indigo-700" onClick={()=>onChange(items.map(x=>x.id===item.id?{...x,read:true}:x))}>Mark read</button>}</div></div>{onChange&&<button type="button" aria-label={"Dismiss "+item.title} onClick={()=>onChange(items.filter(x=>x.id!==item.id))} className="self-start rounded px-2 text-slate-500 hover:bg-slate-100">×</button>}</li>)}</ul>
  {!visible.length&&<p role="status" className="p-8 text-center text-sm text-slate-500">You're all caught up.</p>}
 </section>;
}
export default NotificationCenter;
