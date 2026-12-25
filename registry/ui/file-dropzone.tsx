"use client";
import { useRef, useState } from "react";
export interface FileDropzoneProps {
  accept?: string;
  maxBytes?: number;
  multiple?: boolean;
  onFilesChange?: (files: File[]) => void;
  className?: string;
}
export function FileDropzone({accept="",maxBytes=10*1024*1024,multiple=true,onFilesChange,className=""}:FileDropzoneProps){
  const input=useRef<HTMLInputElement>(null);
  const [files,setFiles]=useState<File[]>([]),[error,setError]=useState(""),[drag,setDrag]=useState(false);
  const patterns=accept.split(",").map(x=>x.trim().toLowerCase()).filter(Boolean);
  function update(list:File[]){setFiles(list);onFilesChange?.(list);}
  function receive(incoming:File[]){const valid:File[]=[];const rejected:string[]=[];
    for(const f of incoming){const type=f.type.toLowerCase();if(f.size>maxBytes||patterns.length&&!patterns.some(p=>p.startsWith(".")?f.name.toLowerCase().endsWith(p):p.endsWith("/*")?type.startsWith(p.slice(0,-1)):type===p)){rejected.push(f.name);continue;}valid.push(f);}
    if(valid.length){const next=multiple?[...files,...valid]:valid.slice(0,1);update(next.filter((f,i)=>next.findIndex(x=>x.name===f.name&&x.size===f.size&&x.lastModified===f.lastModified)===i));}
    setError(rejected.length?"Rejected: "+rejected.join(", "):"");
  }
  return <section aria-label="File dropzone" className={`w-full max-w-lg rounded-2xl bg-white p-4 text-slate-900 shadow-sm border border-slate-200 ${className}`}>
    <div onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);receive(Array.from(e.dataTransfer.files))}} className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors ${drag?"border-indigo-500 bg-indigo-50":"border-slate-300 bg-slate-50"}`}>
      <div aria-hidden="true" className="mx-auto grid size-11 place-items-center rounded-xl bg-indigo-100 text-2xl text-indigo-700">↑</div><h3 className="mt-3 font-semibold">Drop files here</h3><p className="mt-1 text-xs text-slate-500">Up to {Math.round(maxBytes/1024/1024*10)/10} MB per file</p><input ref={input} type="file" aria-label="Choose files" className="sr-only" tabIndex={-1} accept={accept} multiple={multiple} onChange={e=>{receive(Array.from(e.target.files??[]));e.target.value=""}}/><button type="button" onClick={()=>input.current?.click()} className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Browse files</button>
    </div>
    {error&&<p role="alert" className="mt-2 break-all text-sm text-red-700">{error}</p>}
    <ul className="mt-3 space-y-2">{files.map((file,i)=><li key={file.name+file.size+file.lastModified} className="flex items-center gap-2 rounded-lg border border-slate-200 p-3"><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{file.name}</p><p className="text-xs text-slate-500">{Math.ceil(file.size/1024)} KB</p></div><button type="button" aria-label={"Remove "+file.name} className="rounded p-2 text-slate-600 hover:bg-slate-100" onClick={()=>update(files.filter((_,index)=>index!==i))}>×</button></li>)}</ul><p role="status" className="mt-2 text-xs text-slate-500">{files.length} files selected · local only</p>
  </section>;
}
export default FileDropzone;
