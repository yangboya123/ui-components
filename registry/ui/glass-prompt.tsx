"use client";

import { useId, useState } from "react";

export interface GlassPromptProps {
  onSubmit?: (prompt: string, mode: "Ask" | "Build") => void;
  className?: string;
}

export function GlassPrompt({ onSubmit, className = "" }: GlassPromptProps) {
  const inputId = useId();
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState("A quiet space for a clear thought.");
  const [mode, setMode] = useState<"Ask" | "Build">("Ask");

  function submit() {
    if (!prompt.trim()) {
      setStatus("Add a prompt before sending.");
      return;
    }
    onSubmit?.(prompt.trim(), mode);
    setStatus(onSubmit ? "Prompt submitted." : "Prompt ready · connect your model to continue.");
  }

  return (
    <section aria-label="Glass prompt composer" className={`relative mx-auto max-w-2xl overflow-hidden rounded-[28px] border border-white/60 bg-[#eef1ed] p-3 text-[#19211e] shadow-[0_28px_80px_-48px_#344e40] sm:p-4 ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-[radial-gradient(circle,#c6ed9a_0%,#c6ed9a55_24%,transparent_70%)] blur-2xl" />
      <div className="relative rounded-[21px] border border-white/80 bg-white/65 p-4 backdrop-blur-xl sm:p-5">
        <header className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-semibold text-[#65756a]">STUDIO / NEW THREAD</p><h2 className="mt-1 text-lg font-semibold tracking-tight">What are we making?</h2></div><div role="group" aria-label="Prompt mode" className="flex rounded-full border border-[#dbe2db] bg-white/70 p-1">{(["Ask","Build"] as const).map(item=><button key={item} type="button" aria-pressed={mode===item} onClick={()=>setMode(item)} className={`rounded-full px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#70905f] ${mode===item?"bg-[#1d2924] text-white":"text-[#58665d] hover:bg-[#edf1ec]"}`}>{item}</button>)}</div></header>
        <label htmlFor={inputId} className="sr-only">Prompt</label>
        <textarea id={inputId} value={prompt} onChange={event=>setPrompt(event.target.value)} onKeyDown={event=>{if((event.metaKey||event.ctrlKey)&&event.key==="Enter"){event.preventDefault();submit()}}} placeholder="Describe the outcome, not the tool…" className="mt-5 min-h-28 w-full resize-y bg-transparent text-sm leading-6 text-[#1b2520] outline-none placeholder:text-[#8b958d] focus-visible:ring-2 focus-visible:ring-[#8db777]/50" />
        <footer className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#dfe4de] pt-3"><p role="status" aria-live="polite" className="text-xs text-[#56675b]">{status}</p><button type="button" onClick={submit} className="rounded-full bg-[#c9f27b] px-4 py-2 text-xs font-semibold text-[#24301d] transition hover:bg-[#d7fb96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#627d44] focus-visible:ring-offset-2">Send prompt <span aria-hidden="true">↗</span></button></footer>
      </div>
    </section>
  );
}

export default GlassPrompt;
