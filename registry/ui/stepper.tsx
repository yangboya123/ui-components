"use client";
export interface StepperItem { id: string; label: string; detail?: string; }
export interface StepperProps { steps: StepperItem[]; step: number; onStepChange: (step: number) => void; className?: string; }
export function Stepper({steps,step,onStepChange,className=""}:StepperProps){
 const current=Math.max(0,Math.min(steps.length-1,step));
 return <section aria-label="Workflow stepper" className={`w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm ${className}`}>
 <div className="flex items-center justify-between gap-3"><h3 className="font-semibold">Setup progress</h3><span className="text-xs text-slate-500">{steps.length?current+1:0} / {steps.length}</span></div>
 <div className="my-4 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-indigo-600 transition-all motion-reduce:transition-none" style={{width:steps.length?100*(current+1)/steps.length+"%":"0%"}}/></div>
 <ol className="space-y-3">{steps.map((item,i)=><li key={item.id}><button type="button" aria-current={i===current?"step":undefined} onClick={()=>onStepChange(i)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left ${i===current?"border-indigo-300 bg-indigo-50":"border-transparent hover:bg-slate-50"}`}><span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-semibold ${i<=current?"bg-indigo-600 text-white":"bg-slate-100 text-slate-600"}`}>{i<current?"✓":i+1}</span><span><span className="block text-sm font-semibold">{item.label}</span>{item.detail&&<span className="block text-xs text-slate-500">{item.detail}</span>}</span></button></li>)}</ol>
 <div className="mt-5 flex justify-between gap-3"><button type="button" disabled={current===0||!steps.length} onClick={()=>onStepChange(current-1)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm disabled:opacity-40">Back</button><button type="button" disabled={current>=steps.length-1} onClick={()=>onStepChange(current+1)} className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white disabled:opacity-40">Continue</button></div>
 </section>;
}
export default Stepper;
