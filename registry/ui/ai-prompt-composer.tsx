"use client";

import { useRef, useState } from "react";

export default function AIPromptComposer() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [model, setModel] = useState("Orion 3 · Balanced");
  const [prompt, setPrompt] = useState("");
  const [files, setFiles] = useState<string[]>([]);
  const [context, setContext] = useState(true);
  const [reasoning, setReasoning] = useState(false);
  const [web, setWeb] = useState(false);
  const [status, setStatus] = useState("Ready");

  function queuePrompt() {
    setStatus(prompt.trim() ? "Prompt ready · connect an AI provider to run it" : "Write a prompt first");
  }

  return (
    <section aria-label="AI prompt composer" className="mx-auto max-w-xl rounded-[22px] border border-[#303142] bg-[#11121a] bg-[radial-gradient(ellipse_at_76%_0,#25234a,transparent_45%)] p-5 text-slate-100 shadow-2xl">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3"><span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-300 to-indigo-500">✳</span><div><b className="block text-sm">New conversation</b><small className="text-xs text-slate-400">Prompt preview · local only</small></div></div>
        <label className="sr-only" htmlFor="ai-model">Model</label>
        <select id="ai-model" value={model} onChange={e => setModel(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs"><option>Orion 3 · Balanced</option><option>Orion 3 · Deep reasoning</option><option>Swift · Fast</option></select>
      </header>
      <div className="rounded-2xl border border-slate-700 bg-[#171822] p-3">
        <label className="sr-only" htmlFor="ai-prompt">Your prompt</label>
        <textarea id="ai-prompt" value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Ask anything, or describe what you want to make…" className="h-24 w-full resize-y bg-transparent text-sm leading-6 outline-none placeholder:text-slate-500" />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <input ref={fileInput} type="file" multiple className="sr-only" aria-label="Choose context files" onChange={e => setFiles(Array.from(e.target.files ?? []).map(file => file.name))} />
            <button type="button" onClick={() => fileInput.current?.click()} className="rounded-lg border border-slate-700 px-2 py-1.5 text-[10px] text-slate-300">＋ Attach context</button>
            <button type="button" aria-pressed={web} onClick={() => setWeb(value => !value)} className={web ? "rounded-lg bg-indigo-400/20 px-2 py-1.5 text-[10px] text-indigo-200" : "rounded-lg border border-slate-700 px-2 py-1.5 text-[10px] text-slate-300"}>◉ Search web {web ? "on" : ""}</button>
          </div>
          <button type="button" onClick={queuePrompt} className="rounded-lg bg-violet-300 px-4 py-2 text-xs font-bold text-slate-900 hover:bg-violet-200">Run ↗</button>
        </div>
        {files.length > 0 && <p className="mt-2 truncate text-[10px] text-slate-400" aria-live="polite">Attached locally: {files.join(", ")}</p>}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800 pt-3 text-[10px] text-slate-400">
        <label className="flex gap-1.5"><input type="checkbox" checked={context} onChange={e => setContext(e.target.checked)} /> Include project context</label>
        <label className="flex gap-1.5"><input type="checkbox" checked={reasoning} onChange={e => setReasoning(e.target.checked)} /> Think step by step</label>
        <span className="ml-auto text-violet-200" role="status" aria-live="polite">{status}</span>
      </div>
    </section>
  );
}
