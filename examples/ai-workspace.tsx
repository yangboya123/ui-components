"use client";
import { useEffect, useState } from "react";
import AIPromptComposer, { type PromptRequest } from "@/components/ui/ai-prompt-composer";
import WorkflowRunMonitor, { type WorkflowStep } from "@/components/ui/workflow-run-monitor";

const steps: WorkflowStep[] = [
  ["Read request", "Prepare the local sample", "1s"],
  ["Process", "Simulate a workflow step", "1s"],
  ["Review", "Complete local demonstration", "1s"],
];

export default function AIWorkspace() {
  const [request, setRequest] = useState<PromptRequest | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  function reset() { setActive(0); setPaused(false); setFinished(false); }
  useEffect(() => {
    if (!request || paused || finished) return;
    const timer = window.setTimeout(() => {
      if (active === steps.length - 1) setFinished(true);
      else setActive(active + 1);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [request, active, paused, finished]);
  return (
    <main className="mx-auto grid max-w-3xl gap-5 p-4 sm:p-8">
      <header><h1 className="text-2xl font-semibold">AI workspace</h1><p className="text-sm text-slate-600">Local simulation – no network request or upload.</p></header>
      <AIPromptComposer models={["Research", "Writing"]} onSubmit={next => { reset(); setRequest(next); }} />
      {request && <section className="grid gap-3" aria-label="Run details">
        <p className="break-words text-sm">Request: {request.prompt} · {request.model} · {request.files.length} attachments</p>
        <WorkflowRunMonitor steps={steps} activeStep={finished ? steps.length : active} paused={paused} status={finished ? "Completed" : paused ? "Paused" : "Running"} onPausedChange={value => { if (!finished) setPaused(value); }} onRetry={reset} />
        <p role="status" className="text-sm">{finished ? "Local sample completed." : paused ? "Run paused." : "Local sample running."}</p>
      </section>}
    </main>
  );
}
