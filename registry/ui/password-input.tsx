"use client";
import {useState,useId,type InputHTMLAttributes} from "react";
export interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>,"type"> { label:string }
export function PasswordInput({label,id,className="",autoComplete="current-password",...props}:PasswordInputProps){
 const [visible,setVisible]=useState(false),generated=useId(),inputId=id??generated;
 return <div className="w-full space-y-1.5"><label htmlFor={inputId} className="block text-sm font-medium text-slate-900">{label}</label><div className="flex min-w-0 rounded-lg border border-slate-300 bg-white focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-100"><input {...props} id={inputId} autoComplete={autoComplete} type={visible?"text":"password"} className={"min-w-0 flex-1 rounded-l-lg px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-500 "+className}/><button type="button" aria-controls={inputId} aria-label={visible?"Hide password":"Show password"} onClick={()=>setVisible(v=>!v)} className="shrink-0 rounded-r-lg border-l border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-indigo-600">{visible?"Hide":"Show"}</button></div></div>
}
