"use client";

import { useId, useRef, useState } from "react";

export interface PromptRequest {
  prompt: string;
  model: string;
  files: File[];
  includeContext: boolean;
  reasoning: boolean;
  web: boolean;
}
export interface AIPromptComposerProps {
  models?: string[];
  onSubmit?: (request: PromptRequest) => void | Promise<void>;
  className?: string;
}
const defaultModels = ["Orion 3 · Balanced", "Orion 3 · Deep reasoning", "Swift · Fast"];
export default function AIPromptComposer({ models = defaultModels, onSubmit, className = "" }: AIPromptComposerProps) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const [model, setModel] = useState(models[0] ?? "");
  const [prompt, setPrompt] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [context, setContext] = useState(true);
  const [reasoning, setReasoning] = useState(false);
  const [web, setWeb] = useState(false);
  const [status, setStatus] = useState("Ready");

  async function queuePrompt() {
    if (busy) return;
    if (!prompt.trim()) { setStatus("Write a prompt first"); return; }
    if (!onSubmit) { setStatus("Prompt ready · connect an AI provider to run it"); return; }
    setBusy(true);
    setStatus("Submitting…");
    try {
      await onSubmit({ prompt: prompt.trim(), model: models.includes(model) ? model : models[0] ?? "", files, includeContext: context, reasoning, web });
      setStatus("Prompt submitted");
    } catch {
      setStatus("Submission failed · try again");
    } finally { setBusy(false); }
  }

  return (
    <section aria-label="AI prompt composer" className={`mx-auto max-w-xl rounded-[22px] border border-[#303142] bg-[#11121a] bg-[radial-gradient(ellipse_at_76%_0,#25234a,transparent_45%)] p-5 text-slate-100 shadow-2xl ${className}`}>
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3"><span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-300 to-indigo-500">✳</span><div><b className="block text-sm">New conversation</b><small className="text-xs text-slate-400">{onSubmit ? "Configured workspace" : "Prompt preview · local only"}</small></div></div>
        <label className="sr-only" htmlFor={id + "-model"}>Model</label>
        <select id={id + "-model"} value={models.includes(model) ? model : models[0] ?? ""} onChange={e => setModel(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs">{models.map(item => <option key={item}>{item}</option>)}</select>
      </header>
      <div className="rounded-2xl border border-slate-700 bg-[#171822] p-3">
        <label className="sr-only" htmlFor={id + "-prompt"}>Your prompt</label>
        <textarea id={id + "-prompt"} value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Ask anything, or describe what you want to make…" className="h-24 w-full resize-y bg-transparent text-sm leading-6 outline-none placeholder:text-slate-500" />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <input ref={fileInput} type="file" multiple className="sr-only" aria-label="Choose context files" onChange={e => setFiles(Array.from(e.target.files ?? []))} />
            <button type="button" onClick={() => fileInput.current?.click()} className="rounded-lg border border-slate-700 px-2 py-1.5 text-[10px] text-slate-300">＋ Attach context</button>
            <button type="button" aria-pressed={web} onClick={() => setWeb(value => !value)} className={web ? "rounded-lg bg-indigo-400/20 px-2 py-1.5 text-[10px] text-indigo-200" : "rounded-lg border border-slate-700 px-2 py-1.5 text-[10px] text-slate-300"}>◉ Search web {web ? "on" : ""}</button>
          </div>
          <button type="button" onClick={queuePrompt} disabled={busy} aria-busy={busy} className="rounded-lg bg-violet-300 px-4 py-2 text-xs font-bold text-slate-900 hover:bg-violet-200">{busy ? "Running…" : "Run ↗"}</button>
        </div>
        {files.length > 0 && <p className="mt-2 truncate text-[10px] text-slate-400" aria-live="polite">Attached locally: {files.map(file => file.name).join(", ")}</p>}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800 pt-3 text-[10px] text-slate-400">
        <label className="flex gap-1.5"><input type="checkbox" checked={context} onChange={e => setContext(e.target.checked)} /> Include project context</label>
        <label className="flex gap-1.5"><input type="checkbox" checked={reasoning} onChange={e => setReasoning(e.target.checked)} /> Think step by step</label>
        <span className="ml-auto text-violet-200" role="status" aria-live="polite">{status}</span>
      </div>
    </section>
  );
}
