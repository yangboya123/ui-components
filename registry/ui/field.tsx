import {useId,type ReactNode} from "react";
export interface FieldControlProps { id:string; "aria-describedby"?:string; "aria-invalid"?:true; required?:boolean }
export interface FieldProps { label:string; description?:string; error?:string; required?:boolean; children:(props:FieldControlProps)=>ReactNode }
export function Field({label,description,error,required,children}:FieldProps){
 const id=useId(),descId=id+"-description",errorId=id+"-error",describedBy=[description?descId:null,error?errorId:null].filter(Boolean).join(" ")||undefined;
 return <div className="w-full space-y-1.5"><label htmlFor={id} className="block text-sm font-medium text-slate-900">{label}{required&&<span aria-hidden="true" className="ml-1 text-red-700">*</span>}</label>{description&&<p id={descId} className="text-xs text-slate-600">{description}</p>}{children({id,"aria-describedby":describedBy,"aria-invalid":error?true:undefined,required})}{error&&<p id={errorId} role="alert" className="text-xs font-medium text-red-700">{error}</p>}</div>
}
