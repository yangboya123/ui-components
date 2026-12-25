"use client";
import {useId,useState} from "react";
export interface InputOTPProps { label:string; length?:number; value?:string; defaultValue?:string; onValueChange?:(value:string)=>void; disabled?:boolean }
export function InputOTP({label,length=6,value,defaultValue="",onValueChange,disabled}:InputOTPProps){
 const [local,setLocal]=useState(defaultValue),id=useId(),size=Math.max(1,Math.min(8,Math.trunc(length)||6)),current=(value??local).replace(/\D/g,"").slice(0,size);
 function update(raw:string){const next=raw.replace(/\D/g,"").slice(0,size);if(value===undefined)setLocal(next);onValueChange?.(next)}
 return <div className="w-full max-w-sm space-y-2"><label htmlFor={id} className="block text-sm font-medium text-slate-900">{label}</label><div className="relative flex gap-1 rounded-lg focus-within:ring-2 focus-within:ring-indigo-600"><input id={id} type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" maxLength={size} value={current} onChange={e=>update(e.target.value)} disabled={disabled} className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"/>{Array.from({length:size},(_,i)=><span key={i} aria-hidden="true" className={"grid min-w-0 flex-1 place-items-center rounded-md border bg-white py-3 font-mono text-lg font-semibold text-slate-900 "+(i===current.length?"border-indigo-600":"border-slate-300")}>{current[i]??"–"}</span>)}</div><p className="text-xs text-slate-600">Enter {size} digits.</p></div>
}
