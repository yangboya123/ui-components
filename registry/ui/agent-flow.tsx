"use client";
import { useState } from "react";
export interface AgentNode { id:string; label:string; detail:string; status:"done"|"active"|"queued"|"error"; }
export interface AgentStage { id:string; label:string; nodes:AgentNode[]; }
export interface AgentFlowProps { stages:AgentStage[]; selectedId?:string; onSelect?: (node:AgentNode)=>void; className?:string; }
const statusStyle={done:"bg-[#c7f7b0] text-[#1b401c]",active:"bg-[#dce5ff] text-[#243d81]",queued:"bg-[#47515d] text-[#f0f4f8]",error:"bg-[#fecaca] text-[#7f1d1d]"};
const statusName={done:"Completed",active:"Running",queued:"Queued",error:"Failed"};
export function AgentFlow({stages,selectedId,onSelect,className=""}:AgentFlowProps){
 const nodes=stages.flatMap(s=>s.nodes);
 const [selection,setSelection]=useState(nodes.find(n=>n.status==="active")?.id??nodes[0]?.id??"");
 const node=nodes.find(n=>n.id===(selectedId??selection))??nodes[0];
 return <section aria-label="Agent flow" className={`w-full max-w-3xl overflow-hidden rounded-[26px] border border-[#383c42] bg-[#181b21] p-4 text-[#f4f5f6] shadow-[0_20px_60px_#0b0c1555] sm:p-6 ${className}`}>
 <header className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><span aria-hidden="true" className="grid size-10 place-items-center rounded-xl border border-[#696a80] bg-[#333348] text-lg text-[#d5d0ff]">⌘</span><div><h3 className="font-semibold tracking-tight">Agent orchestration</h3><p className="text-xs text-[#c4c9d4]">{nodes.length} tasks · {nodes.filter(n=>n.status==="done").length} complete</p></div></div><span className="rounded-full border border-[#56536b] bg-[#2e2b3b] px-3 py-1 text-xs text-[#ded8ff]">Execution map</span></header>
 <div className="mt-5 overflow-hidden rounded-2xl border border-[#3b424b] bg-[#10141a] bg-[radial-gradient(#3a4352_1px,transparent_1px)] bg-[size:15px_15px] p-3 sm:p-5">
 <ol className="grid items-center gap-2" style={{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,145px),1fr))"}}>{stages.map((stage,i)=><li key={stage.id} className="flex min-w-0 items-center gap-2"><div className="min-w-0 flex-1 space-y-2"><p className="text-center text-[11px] font-medium text-[#bfc9d8]">{stage.label}</p>{stage.nodes.map(n=><button type="button" key={n.id} aria-pressed={node?.id===n.id} onClick={()=>{setSelection(n.id);onSelect?.(n)}} className={`flex w-full items-center gap-2 rounded-xl border p-2.5 text-left transition-colors motion-reduce:transition-none ${node?.id===n.id?"border-[#b6b1ff] bg-[#30314a]":"border-[#4a5564] bg-[#242a33] hover:border-[#999dc0]"}`}><span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${statusStyle[n.status].split(" ")[0]}`}/><span className="min-w-0 flex-1"><b className="block break-words text-xs font-semibold">{n.label}</b><span className="text-[10px] text-[#c0cbd8]">{statusName[n.status]}</span></span></button>)}</div>{i<stages.length-1&&<span aria-hidden="true" className="self-center text-sm text-[#b0aaff]">→</span>}</li>)}</ol>
 </div>
 {node?<div className="mt-4 rounded-xl border border-[#434853] bg-[#242932] p-4"><div className="flex flex-wrap items-center justify-between gap-2"><strong className="text-sm">{node.label}</strong><span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${statusStyle[node.status]}`}>{statusName[node.status]}</span></div><p role="status" className="mt-2 text-xs leading-5 text-[#d0d8e4]">{node.detail}</p></div>:<p className="mt-4 text-sm text-[#d0d8e4]">No tasks.</p>}
 </section>;
}
export default AgentFlow;
