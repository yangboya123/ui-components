"use client";

import { useId, useRef, useState } from "react";

const files = [
  { name: "brief.md", language: "Markdown", lines: ["# Northstar release", "", "Ship a quieter, clearer workspace.", "", "- Keep the navigation close", "- Let the work lead the layout", "- Make state changes legible"] },
  { name: "tokens.css", language: "CSS", lines: [":root {", "  --canvas: #f3f4ef;", "  --ink: #1b2420;", "  --signal: #c9f27b;", "  --line: #d8ded8;", "}"] },
  { name: "notes.txt", language: "Plain text", lines: ["Direction: calm utility.", "One vivid signal, then restraint.", "No gradients as decoration.", "Motion follows the action."] },
];

export interface TerminalWorkbenchProps {
  className?: string;
}

export function TerminalWorkbench({ className = "" }: TerminalWorkbenchProps) {
  const id = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [active, setActive] = useState(0);
  const [copyStatus, setCopyStatus] = useState("");
  const file = files[active];

  async function copy() {
    try {
      await navigator.clipboard.writeText(file.lines.join("\n"));
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Copy failed. Select the text and copy it manually.");
    }
  }

  return (
    <section aria-label="Code workbench" className={`mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#282c2b] bg-[#151918] text-[#e3e9e5] shadow-2xl ${className}`}>
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-3"><div className="flex items-center gap-2"><span aria-hidden="true" className="size-2 rounded-full bg-[#c9f27b]" /><p className="text-xs font-medium text-[#d2d9d4]">WORKSPACE / NOTES</p></div><button type="button" onClick={copy} className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#c8d1cb] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9f27b]">{copyStatus === "Copied" ? "Copied" : "Copy file"}</button></header>
      <div role="tablist" aria-label="Workbench files" className="flex gap-1 border-b border-white/10 px-2 pt-2">{files.map((item,index)=><button key={item.name} type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel`} ref={node => { tabRefs.current[index] = node; }} onKeyDown={event => { let next = index; if (event.key === "ArrowRight") next = (index + 1) % files.length; else if (event.key === "ArrowLeft") next = (index + files.length - 1) % files.length; else if (event.key === "Home") next = 0; else if (event.key === "End") next = files.length - 1; else return; event.preventDefault(); setActive(next); setCopyStatus(""); tabRefs.current[next]?.focus(); }} aria-selected={active===index} tabIndex={active===index?0:-1} onClick={()=>{setActive(index);setCopyStatus("")}} className={`rounded-t-md px-3 py-2 font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c9f27b] ${active===index?"bg-[#242a27] text-white":"text-[#8c9890] hover:text-white"}`}>{item.name}</button>)}</div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} tabIndex={0} className="min-h-56 overflow-auto bg-[#111513] p-4 font-mono text-xs leading-6"><p className="mb-3 text-[10px] text-[#87938b]">{file.language} <span aria-hidden="true">·</span> UTF-8</p><pre className="m-0 whitespace-pre-wrap text-[#dce5de]"><code>{file.lines.map((line,index)=><span key={index} className="block"><span aria-hidden="true" className="mr-4 select-none text-[#59655d]">{String(index+1).padStart(2,"0")}</span>{line||" "}</span>)}</code></pre></div>
      <footer role="status" aria-live="polite" className="border-t border-white/10 px-4 py-2 text-[11px] text-[#93a097]">{copyStatus || `Preview · ${file.name}`}</footer>
    </section>
  );
}

export default TerminalWorkbench;
