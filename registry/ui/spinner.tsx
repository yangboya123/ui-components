export interface SpinnerProps { label?:string; size?:"sm"|"md"|"lg"; className?:string }
export function Spinner({label="Loading",size="md",className=""}:SpinnerProps){
 const sizeClass={sm:"size-4",md:"size-6",lg:"size-9"}[size];
 return <span role="status" className={"inline-flex items-center gap-2 text-sm text-slate-700 "+className}><span aria-hidden="true" className={sizeClass+" shrink-0 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-700 motion-reduce:animate-none"}/><span>{label}</span></span>
}
