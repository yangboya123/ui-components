"use client";
import { useMemo, useState, type ReactNode } from "react";

export interface GridRow { id: string; [key: string]: string | number; }
export interface GridColumn { key: string; label: string; render?: (value: string | number | undefined, row: GridRow) => ReactNode; }
export interface DataGridProps {
  rows: GridRow[];
  columns: GridColumn[];
  title?: string;
  pageSize?: number;
  onSelectionChange?: (ids: string[]) => void;
  className?: string;
}
export function DataGrid({ rows, columns, title = "Records", pageSize = 5, onSelectionChange, className = "" }: DataGridProps) {
  const [query,setQuery]=useState("");
  const [sort,setSort]=useState<{key:string; asc:boolean} | null>(null);
  const [page,setPage]=useState(0);
  const [selected,setSelected]=useState<string[]>([]);
  const size=Math.max(1, Math.floor(pageSize)||5);
  const result=useMemo(()=>{
    const filtered=rows.filter(row=>columns.some(c=>String(row[c.key]??"").toLowerCase().includes(query.toLowerCase().trim())));
    return sort ? [...filtered].sort((a,b)=>{
      const x=a[sort.key],y=b[sort.key];
      return (typeof x==="number"&&typeof y==="number"?x-y:String(x??"").localeCompare(String(y??""),undefined,{numeric:true}))*(sort.asc?1:-1);
    }):filtered;
  },[rows,columns,query,sort]);
  const count=Math.max(1,Math.ceil(result.length/size)), current=Math.min(page,count-1);
  const visible=result.slice(current*size,(current+1)*size);
  const selection=selected.filter(id=>rows.some(row=>row.id===id));
  function select(id:string){const next=selection.includes(id)?selection.filter(x=>x!==id):[...selection,id];setSelected(next);onSelectionChange?.(next);}
  return <section aria-label="Data grid" className={`w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm ${className}`}>
    <div className="flex flex-wrap items-center justify-between gap-3 p-4">
      <div><h3 className="font-semibold">{title}</h3><p className="text-xs text-slate-500" role="status">{result.length} results · {selection.length} selected</p></div>
      <input aria-label="Search rows" value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}} placeholder="Search records…" className="min-w-0 max-w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"/>
    </div>
    <div className="overflow-x-auto"><table className="w-full min-w-[360px] border-collapse text-left text-sm"><thead className="border-y border-slate-200 bg-slate-50 text-xs text-slate-600"><tr><th scope="col" className="p-3">Select</th>{columns.map(c=><th scope="col" key={c.key} aria-sort={sort?.key===c.key?(sort.asc?"ascending":"descending"):"none"} className="p-3"><button type="button" className="inline-flex items-center gap-1 font-semibold" onClick={()=>{setSort({key:c.key,asc:sort?.key===c.key?!sort.asc:true});setPage(0)}}>{c.label}<span aria-hidden="true">{sort?.key===c.key?(sort.asc?"↑":"↓"):"↕"}</span></button></th>)}</tr></thead><tbody>{visible.map(row=><tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50"><td className="p-3"><input type="checkbox" aria-label={"Select "+row.id} checked={selection.includes(row.id)} onChange={()=>select(row.id)}/></td>{columns.map(c=><td key={c.key} className="p-3 whitespace-nowrap">{c.render?c.render(row[c.key],row):row[c.key]}</td>)}</tr>)}{!visible.length&&<tr><td colSpan={columns.length+1} className="p-8 text-center text-slate-500">No matching records.</td></tr>}</tbody></table></div>
    <footer className="flex items-center justify-between gap-3 p-3 text-xs text-slate-500"><span>Page {current+1} of {count}</span><div className="flex gap-2"><button type="button" disabled={current===0} onClick={()=>setPage(current-1)} className="rounded-md border border-slate-200 px-3 py-2 disabled:opacity-40">Previous</button><button type="button" disabled={current>=count-1} onClick={()=>setPage(current+1)} className="rounded-md border border-slate-200 px-3 py-2 disabled:opacity-40">Next</button></div></footer>
  </section>;
}
export default DataGrid;
