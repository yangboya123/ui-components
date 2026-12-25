import { useId, type InputHTMLAttributes, type ReactNode } from "react";
export interface InputGroupProps extends InputHTMLAttributes<HTMLInputElement> { label:string; leading?:ReactNode; trailing?:ReactNode }
export function InputGroup({label,leading,trailing,id,className="",...props}:InputGroupProps){
 const generated=useId(),inputId=id??generated;
 return <div className="w-full space-y-1.5"><label htmlFor={inputId} className="block text-sm font-medium text-slate-900">{label}</label><div className="flex min-w-0 items-center rounded-lg border border-slate-300 bg-white text-slate-900 focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-100">{leading&&<span aria-hidden="true" className="shrink-0 border-r border-slate-200 px-3 py-2 text-sm text-slate-600">{leading}</span>}<input {...props} id={inputId} className={"min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-slate-500 disabled:opacity-60 "+className}/>{trailing&&<span aria-hidden="true" className="shrink-0 border-l border-slate-200 px-3 py-2 text-sm text-slate-600">{trailing}</span>}</div></div>
}
