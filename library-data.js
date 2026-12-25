window.UI_LIBRARY = [
  {
    "name": "command-palette",
    "type": "registry:ui",
    "title": "Command Palette",
    "description": "Searchable command palette with keyboard navigation and action feedback.",
    "files": [
      {
        "path": "registry/ui/command-palette.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { CommandPalette } from \"@/components/ui/command-palette\";\n\nexport default function Example() {\n  return <CommandPalette actions={[{ icon: \"+\", title: \"New project\", detail: \"Create a workspace\", key: \"N\", group: \"Workspace\" }]} onAction={action => console.log(action.title)} />;\n}\n",
    "source": "\"use client\";\n\nimport { useEffect, useId, useMemo, useState, type KeyboardEvent } from \"react\";\n\nexport type PaletteAction = { icon: string; title: string; detail: string; key: string; group: string };\n\nconst defaultActions: PaletteAction[] = [\n  { icon: \"+\", title: \"Start a new project\", detail: \"Create a workspace from a prompt\", key: \"⌘ N\", group: \"Workspace\" },\n  { icon: \"⌕\", title: \"Search the knowledge base\", detail: \"Find docs, notes, and decisions\", key: \"⌘ /\", group: \"Workspace\" },\n  { icon: \"✳\", title: \"Change model\", detail: \"Choose speed, quality, or cost\", key: \"⌘ M\", group: \"Assistant\" },\n];\n\nexport interface CommandPaletteProps {\n  actions?: PaletteAction[];\n  onAction?: (action: PaletteAction) => void;\n  placeholder?: string;\n  className?: string;\n}\nexport function CommandPalette({ actions = defaultActions, onAction, placeholder = \"Search commands or type a question…\", className = \"\" }: CommandPaletteProps) {\n  const id = useId();\n  const [query, setQuery] = useState(\"\");\n  const [status, setStatus] = useState(\"Ready for a command\");\n  const [activeIndex, setActiveIndex] = useState(0);\n  const visible = useMemo(\n    () => actions.filter((a) => (a.title + \" \" + a.detail).toLowerCase().includes(query.toLowerCase())),\n    [query, actions],\n  );\n\n  useEffect(() => setActiveIndex(0), [query, actions]);\n\n  function run(action: PaletteAction | undefined) {\n    if (!action) return;\n    onAction?.(action);\n    setStatus(action.title + (onAction ? \" selected\" : \" opened\"));\n  }\n\n  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {\n    if (event.key === \"ArrowDown\" && visible.length) {\n      event.preventDefault();\n      setActiveIndex((index) => (index + 1) % visible.length);\n    } else if (event.key === \"ArrowUp\" && visible.length) {\n      event.preventDefault();\n      setActiveIndex((index) => (index - 1 + visible.length) % visible.length);\n    } else if (event.key === \"Enter\") {\n      event.preventDefault();\n      run(visible[activeIndex]);\n    } else if (event.key === \"Escape\") {\n      setQuery(\"\");\n      setStatus(\"Ready for a command\");\n    }\n  }\n\n  return (\n    <section aria-label=\"Command palette\" className={`mx-auto max-w-lg rounded-2xl border border-slate-700 bg-[#0c0e14] p-4 text-slate-100 shadow-2xl ${className}`}>\n      <label className=\"flex items-center gap-3 rounded-xl border border-slate-700 bg-[#141722] px-3 py-3\">\n        <span aria-hidden=\"true\">⌕</span>\n        <input\n          autoFocus\n          aria-label=\"Search commands\"\n          role=\"combobox\"\n          aria-autocomplete=\"list\"\n          aria-expanded={true}\n          aria-controls={id + \"-actions\"}\n          aria-activedescendant={visible.length ? `${id}-action-${activeIndex}` : undefined}\n          value={query}\n          onChange={(event) => setQuery(event.target.value)}\n          onKeyDown={handleKeyDown}\n          placeholder={placeholder}\n          className=\"min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400\"\n        />\n        <kbd className=\"rounded border border-slate-600 px-1.5 py-1 text-[10px] text-slate-400\">⌘ K</kbd>\n      </label>\n      <div className=\"my-4 flex justify-between text-[10px] uppercase tracking-widest text-slate-400\">\n        <span>Quick actions</span><span>↑ ↓ navigate · ↵ run · esc clear</span>\n      </div>\n      <div id={id + \"-actions\"} role=\"listbox\" aria-label=\"Quick actions\" className=\"space-y-1\">\n        {visible.length ? visible.map((action, index) => (\n          <button\n            id={`${id}-action-${index}`}\n            key={action.title}\n            type=\"button\"\n            role=\"option\"\n            tabIndex={-1}\n            aria-selected={activeIndex === index}\n            onMouseEnter={() => setActiveIndex(index)}\n            onClick={() => run(action)}\n            className={activeIndex === index\n              ? \"flex w-full items-center gap-3 rounded-xl bg-slate-800 p-3 text-left\"\n              : \"flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-slate-800\"}\n          >\n            <span aria-hidden=\"true\" className=\"grid h-8 w-8 place-items-center rounded-lg border border-slate-700 text-indigo-300\">{action.icon}</span>\n            <span className=\"flex-1 text-sm\">{action.title}<small className=\"block text-xs text-slate-400\">{action.detail}</small></span>\n            <kbd className=\"text-[10px] text-slate-400\">{action.key}</kbd>\n          </button>\n        )) : <p className=\"px-3 py-5 text-center text-sm text-slate-400\">No matching commands</p>}\n      </div>\n      <footer aria-live=\"polite\" className=\"mt-3 border-t border-slate-800 pt-3 text-xs text-slate-400\">{status}</footer>\n    </section>\n  );\n}\n\nexport default CommandPalette;\n",
    "api": "export type PaletteAction = { icon: string; title: string; detail: string; key: string; group: string };\n\nexport interface CommandPaletteProps {\n  actions?: PaletteAction[];\n  onAction?: (action: PaletteAction) => void;\n  placeholder?: string;\n  className?: string;\n}\n\nexport function CommandPalette({ actions = defaultActions, onAction, placeholder = \"Search commands or type a question…\", className = \"\" }: CommandPaletteProps)",
    "note": "Pass your own actions and handle onAction to navigate or run an actual command. Arrow keys and Enter select a result.",
    "dependencies": []
  },
  {
    "name": "ai-prompt-composer",
    "type": "registry:ui",
    "title": "AI Prompt Composer",
    "description": "Prompt composer with model selection, project context, reasoning, and web search controls.",
    "files": [
      {
        "path": "registry/ui/ai-prompt-composer.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport AIPromptComposer from \"@/components/ui/ai-prompt-composer\";\n\nexport default function Example() {\n  return <AIPromptComposer models={[\"Fast\", \"Reasoning\"]} onSubmit={async request => { console.log(request.prompt, request.model, request.files); }} />;\n}\n",
    "source": "\"use client\";\n\nimport { useId, useRef, useState } from \"react\";\n\nexport interface PromptRequest {\n  prompt: string;\n  model: string;\n  files: File[];\n  includeContext: boolean;\n  reasoning: boolean;\n  web: boolean;\n}\nexport interface AIPromptComposerProps {\n  models?: string[];\n  onSubmit?: (request: PromptRequest) => void | Promise<void>;\n  className?: string;\n}\nconst defaultModels = [\"Orion 3 · Balanced\", \"Orion 3 · Deep reasoning\", \"Swift · Fast\"];\nexport default function AIPromptComposer({ models = defaultModels, onSubmit, className = \"\" }: AIPromptComposerProps) {\n  const id = useId();\n  const [busy, setBusy] = useState(false);\n  const fileInput = useRef<HTMLInputElement>(null);\n  const [model, setModel] = useState(models[0] ?? \"\");\n  const [prompt, setPrompt] = useState(\"\");\n  const [files, setFiles] = useState<File[]>([]);\n  const [context, setContext] = useState(true);\n  const [reasoning, setReasoning] = useState(false);\n  const [web, setWeb] = useState(false);\n  const [status, setStatus] = useState(\"Ready\");\n\n  async function queuePrompt() {\n    if (busy) return;\n    if (!prompt.trim()) { setStatus(\"Write a prompt first\"); return; }\n    if (!onSubmit) { setStatus(\"Prompt ready · connect an AI provider to run it\"); return; }\n    setBusy(true);\n    setStatus(\"Submitting…\");\n    try {\n      await onSubmit({ prompt: prompt.trim(), model: models.includes(model) ? model : models[0] ?? \"\", files, includeContext: context, reasoning, web });\n      setStatus(\"Prompt submitted\");\n    } catch {\n      setStatus(\"Submission failed · try again\");\n    } finally { setBusy(false); }\n  }\n\n  return (\n    <section aria-label=\"AI prompt composer\" className={`mx-auto max-w-xl rounded-[22px] border border-[#303142] bg-[#11121a] bg-[radial-gradient(ellipse_at_76%_0,#25234a,transparent_45%)] p-5 text-slate-100 shadow-2xl ${className}`}>\n      <header className=\"mb-4 flex flex-wrap items-center justify-between gap-3\">\n        <div className=\"flex items-center gap-3\"><span aria-hidden=\"true\" className=\"grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-300 to-indigo-500\">✳</span><div><b className=\"block text-sm\">New conversation</b><small className=\"text-xs text-slate-400\">{onSubmit ? \"Configured workspace\" : \"Prompt preview · local only\"}</small></div></div>\n        <label className=\"sr-only\" htmlFor={id + \"-model\"}>Model</label>\n        <select id={id + \"-model\"} value={models.includes(model) ? model : models[0] ?? \"\"} onChange={e => setModel(e.target.value)} className=\"rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs\">{models.map(item => <option key={item}>{item}</option>)}</select>\n      </header>\n      <div className=\"rounded-2xl border border-slate-700 bg-[#171822] p-3\">\n        <label className=\"sr-only\" htmlFor={id + \"-prompt\"}>Your prompt</label>\n        <textarea id={id + \"-prompt\"} value={prompt} onChange={e => setPrompt(e.target.value)} placeholder=\"Ask anything, or describe what you want to make…\" className=\"h-24 w-full resize-y bg-transparent text-sm leading-6 outline-none placeholder:text-slate-500\" />\n        <div className=\"mt-2 flex flex-wrap items-center justify-between gap-2\">\n          <div className=\"flex flex-wrap gap-2\">\n            <input ref={fileInput} type=\"file\" multiple className=\"sr-only\" aria-label=\"Choose context files\" onChange={e => setFiles(Array.from(e.target.files ?? []))} />\n            <button type=\"button\" onClick={() => fileInput.current?.click()} className=\"rounded-lg border border-slate-700 px-2 py-1.5 text-[10px] text-slate-300\">＋ Attach context</button>\n            <button type=\"button\" aria-pressed={web} onClick={() => setWeb(value => !value)} className={web ? \"rounded-lg bg-indigo-400/20 px-2 py-1.5 text-[10px] text-indigo-200\" : \"rounded-lg border border-slate-700 px-2 py-1.5 text-[10px] text-slate-300\"}>◉ Search web {web ? \"on\" : \"\"}</button>\n          </div>\n          <button type=\"button\" onClick={queuePrompt} disabled={busy} aria-busy={busy} className=\"rounded-lg bg-violet-300 px-4 py-2 text-xs font-bold text-slate-900 hover:bg-violet-200\">{busy ? \"Running…\" : \"Run ↗\"}</button>\n        </div>\n        {files.length > 0 && <p className=\"mt-2 truncate text-[10px] text-slate-400\" aria-live=\"polite\">Attached locally: {files.map(file => file.name).join(\", \")}</p>}\n      </div>\n      <div className=\"mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800 pt-3 text-[10px] text-slate-400\">\n        <label className=\"flex gap-1.5\"><input type=\"checkbox\" checked={context} onChange={e => setContext(e.target.checked)} /> Include project context</label>\n        <label className=\"flex gap-1.5\"><input type=\"checkbox\" checked={reasoning} onChange={e => setReasoning(e.target.checked)} /> Think step by step</label>\n        <span className=\"ml-auto text-violet-200\" role=\"status\" aria-live=\"polite\">{status}</span>\n      </div>\n    </section>\n  );\n}\n",
    "api": "export interface PromptRequest {\n  prompt: string;\n  model: string;\n  files: File[];\n  includeContext: boolean;\n  reasoning: boolean;\n  web: boolean;\n}\n\nexport interface AIPromptComposerProps {\n  models?: string[];\n  onSubmit?: (request: PromptRequest) => void | Promise<void>;\n  className?: string;\n}\n\nexport default function AIPromptComposer({ models = defaultModels, onSubmit, className = \"\" }: AIPromptComposerProps)",
    "note": "Provide models and an asynchronous onSubmit handler. The payload includes the actual File objects; connect your own provider.",
    "dependencies": []
  },
  {
    "name": "workflow-run-monitor",
    "type": "registry:ui",
    "title": "Workflow Run Monitor",
    "description": "AI workflow status timeline with pause, resume, and retry actions.",
    "files": [
      {
        "path": "registry/ui/workflow-run-monitor.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport WorkflowRunMonitor from \"@/components/ui/workflow-run-monitor\";\n\nexport default function Example() {\n  const [paused, setPaused] = useState(false);\n  const [step, setStep] = useState(1);\n  return <WorkflowRunMonitor title=\"Build pipeline\" runLabel=\"Run 42\" steps={[[\"Fetch\", \"Sources loaded\", \"2s\"], [\"Build\", \"Compiling\", \"Running\"], [\"Deploy\", \"Waiting\", \"Queued\"]]} activeStep={step} paused={paused} status={paused ? \"Paused\" : \"Running\"} onPausedChange={setPaused} onRetry={() => setStep(0)} />;\n}\n",
    "source": "\"use client\";\n\nimport { useState } from \"react\";\n\nexport type WorkflowStep = [title: string, detail: string, time: string];\nconst defaultSteps: WorkflowStep[] = [\n  [\"Gathering sources\", \"12 documents indexed and ranked\", \"8.2s\"],\n  [\"Extracting key findings\", \"Comparing evidence across 4 themes\", \"Running\"],\n  [\"Drafting synthesis\", \"Waiting for previous step\", \"Queued\"],\n  [\"Review and deliver\", \"Quality check and final output\", \"Queued\"],\n];\n\nexport interface WorkflowRunMonitorProps {\n  title?: string;\n  runLabel?: string;\n  steps?: WorkflowStep[];\n  activeStep?: number;\n  paused?: boolean;\n  status?: string;\n  estimate?: string;\n  onPausedChange?: (paused: boolean) => void;\n  onRetry?: () => void;\n  className?: string;\n}\nexport default function WorkflowRunMonitor({ title = \"Research synthesis\", runLabel = \"Run #2048 · Local preview\", steps = defaultSteps, activeStep: controlledStep, paused: controlledPaused, status: controlledStatus, estimate = \"Estimate 18 sec\", onPausedChange, onRetry, className = \"\" }: WorkflowRunMonitorProps) {\n  const [internalPaused, setPaused] = useState(false);\n  const [internalStep, setActiveStep] = useState(1);\n  const [status, setStatus] = useState(\"Preview · 2 of 4 steps\");\n  const paused = controlledPaused ?? internalPaused;\n  const activeStep = Math.max(0, Math.min(steps.length, controlledStep ?? internalStep));\n  const progress = steps.length ? Math.min(100, ((activeStep + 1) / steps.length) * 100) : 0;\n\n  function togglePause() {\n    const next = !paused;\n    if (controlledPaused === undefined) setPaused(next);\n    onPausedChange?.(next);\n    setStatus(next ? \"Paused · preview state\" : `Running · ${Math.min(activeStep + 1, steps.length)} of ${steps.length} steps`);\n  }\n\n  function retry() {\n    if (onRetry) { onRetry(); return; }\n    setPaused(false);\n    setActiveStep(0);\n    setStatus(\"Retry preview · backend is not connected\");\n  }\n\n  return <section aria-label=\"Workflow run monitor\" className={`mx-auto max-w-lg rounded-[20px] border border-[#292d34] bg-[#101216] p-5 text-slate-100 shadow-2xl ${className}`}>\n    <header className=\"flex flex-wrap items-center justify-between gap-3\"><div className=\"flex items-center gap-3\"><span aria-hidden=\"true\" className=\"grid h-9 w-9 place-items-center rounded-xl bg-emerald-950 text-emerald-300\">⟳</span><div><b className=\"block text-sm\">{title}</b><small className=\"text-xs text-slate-400\">{runLabel}</small></div></div><div className=\"flex gap-2\"><button type=\"button\" aria-pressed={paused} onClick={togglePause} className=\"rounded-lg border border-slate-700 px-2.5 py-1.5 text-[10px]\">{paused ? \"▶ Resume\" : \"Ⅱ Pause\"}</button><button type=\"button\" onClick={retry} className=\"rounded-lg border border-slate-700 px-2.5 py-1.5 text-[10px]\">↻ Retry</button></div></header>\n    <div className=\"my-5 h-1 overflow-hidden rounded bg-slate-800\" role=\"progressbar\" aria-label=\"Workflow progress\" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><div className=\"h-full bg-gradient-to-r from-emerald-400 to-teal-200 transition-all\" style={{ width: `${progress}%` }} /></div>\n    <ol className=\"m-0 list-none p-0\">{steps.map(([title, detail, time], index) => {\n      const state = index < activeStep ? \"done\" : index === activeStep ? \"active\" : \"pending\";\n      return <li key={title} className=\"relative grid min-h-[56px] grid-cols-[24px_1fr_auto] gap-3\">{index < steps.length - 1 && <i aria-hidden=\"true\" className=\"absolute bottom-0 left-[11px] top-6 w-px bg-slate-700\" />}<span aria-hidden=\"true\" className={state === \"done\" ? \"z-10 grid h-6 w-6 place-items-center rounded-full bg-emerald-950 text-[10px] text-emerald-300\" : state === \"active\" ? \"z-10 grid h-6 w-6 place-items-center rounded-full border border-emerald-400 bg-emerald-950 text-[10px] text-emerald-300\" : \"z-10 grid h-6 w-6 place-items-center rounded-full border border-slate-700 bg-[#101216] text-[10px] text-slate-400\"}>{state === \"done\" ? \"✓\" : state === \"active\" ? \"✳\" : index + 1}</span><div><b className=\"text-xs font-medium\">{title}</b><small className=\"mt-0.5 block text-[10px] text-slate-400\">{detail}</small></div><span className=\"pt-1 text-[10px] text-slate-400\">{time}</span></li>;\n    })}</ol>\n    <footer className=\"mt-2 flex justify-between border-t border-slate-800 pt-3 text-[10px]\"><span className=\"text-emerald-200\" role=\"status\" aria-live=\"polite\">{controlledStatus ?? status}</span><span className=\"text-slate-400\">{estimate}</span></footer>\n  </section>;\n}\n",
    "api": "export type WorkflowStep = [title: string, detail: string, time: string];\n\nexport interface WorkflowRunMonitorProps {\n  title?: string;\n  runLabel?: string;\n  steps?: WorkflowStep[];\n  activeStep?: number;\n  paused?: boolean;\n  status?: string;\n  estimate?: string;\n  onPausedChange?: (paused: boolean) => void;\n  onRetry?: () => void;\n  className?: string;\n}\n\nexport default function WorkflowRunMonitor({ title = \"Research synthesis\", runLabel = \"Run #2048 · Local preview\", steps = defaultSteps, activeStep: controlledStep, paused: controlledPaused, status: controlledStatus, estimate = \"Estimate 18 sec\", onPausedChange, onRetry, className = \"\" }: WorkflowRunMonitorProps)",
    "note": "Pass steps, activeStep, paused and status from your running job. Handle onPausedChange and onRetry in the application.",
    "dependencies": []
  },
  {
    "name": "button",
    "type": "registry:ui",
    "title": "Button",
    "description": "Button with size and intent variants, native props, disabled states, and keyboard focus styling.",
    "files": [
      {
        "path": "registry/ui/button.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Button } from \"@/components/ui/button\";\n\nexport default function Example() {\n  const [saved,setSaved] = useState(false);\n  return (<div className=\"flex flex-wrap items-center justify-center gap-3\"><Button onClick={()=>setSaved(true)}>{saved?\"Saved\":\"Save changes\"}</Button><Button variant=\"outline\" onClick={()=>setSaved(false)}>Reset</Button></div>);\n}\n",
    "source": "import type { ButtonHTMLAttributes } from \"react\";\n\nexport type ButtonVariant = \"primary\" | \"secondary\" | \"outline\" | \"ghost\" | \"destructive\";\nexport type ButtonSize = \"sm\" | \"md\" | \"lg\" | \"icon\";\n\nexport interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {\n  variant?: ButtonVariant;\n  size?: ButtonSize;\n}\n\nconst variants: Record<ButtonVariant, string> = {\n  primary: \"bg-slate-950 text-white hover:bg-slate-800 focus-visible:ring-slate-500\",\n  secondary: \"bg-slate-100 text-slate-900 hover:bg-slate-200 focus-visible:ring-slate-400\",\n  outline: \"border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 focus-visible:ring-slate-400\",\n  ghost: \"bg-transparent text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-400\",\n  destructive: \"bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500\",\n};\n\nconst sizes: Record<ButtonSize, string> = {\n  sm: \"min-h-8 px-3 text-xs\",\n  md: \"min-h-10 px-4 text-sm\",\n  lg: \"min-h-12 px-6 text-base\",\n  icon: \"size-10 p-0\",\n};\n\nexport function Button({ variant = \"primary\", size = \"md\", type = \"button\", className = \"\", ...props }: ButtonProps) {\n  return (\n    <button\n      {...props}\n      type={type}\n      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}\n    />\n  );\n}\n\nexport default Button;\n",
    "api": "export type ButtonVariant = \"primary\" | \"secondary\" | \"outline\" | \"ghost\" | \"destructive\";\n\nexport type ButtonSize = \"sm\" | \"md\" | \"lg\" | \"icon\";\n\nexport interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {\n  variant?: ButtonVariant;\n  size?: ButtonSize;\n}\n\nexport function Button({ variant = \"primary\", size = \"md\", type = \"button\", className = \"\", ...props }: ButtonProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "badge",
    "type": "registry:ui",
    "title": "Badge",
    "description": "Compact status label with neutral, success, warning, danger, and info variants.",
    "files": [
      {
        "path": "registry/ui/badge.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Feedback",
    "usage": "\"use client\";\nimport { Badge } from \"@/components/ui/badge\";\n\nexport default function Example() {\n  return (<div className=\"flex flex-wrap justify-center gap-3\"><Badge variant=\"success\">Ready</Badge><Badge variant=\"warning\">Review</Badge><Badge variant=\"info\">In progress</Badge></div>);\n}\n",
    "source": "import type { HTMLAttributes } from \"react\";\n\nexport type BadgeVariant = \"neutral\" | \"success\" | \"warning\" | \"danger\" | \"info\";\n\nexport interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {\n  variant?: BadgeVariant;\n}\n\nconst variants: Record<BadgeVariant, string> = {\n  neutral: \"bg-slate-100 text-slate-700 ring-slate-200\",\n  success: \"bg-emerald-50 text-emerald-800 ring-emerald-200\",\n  warning: \"bg-amber-50 text-amber-900 ring-amber-200\",\n  danger: \"bg-red-50 text-red-800 ring-red-200\",\n  info: \"bg-sky-50 text-sky-800 ring-sky-200\",\n};\n\nexport function Badge({ variant = \"neutral\", className = \"\", ...props }: BadgeProps) {\n  return <span {...props} className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${variants[variant]} ${className}`} />;\n}\n\nexport default Badge;\n",
    "api": "export type BadgeVariant = \"neutral\" | \"success\" | \"warning\" | \"danger\" | \"info\";\n\nexport interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {\n  variant?: BadgeVariant;\n}\n\nexport function Badge({ variant = \"neutral\", className = \"\", ...props }: BadgeProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "card",
    "type": "registry:ui",
    "title": "Card",
    "description": "Composable card sections for headers, descriptions, content, and actions.",
    "files": [
      {
        "path": "registry/ui/card.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Button } from \"@/components/ui/button\";\nimport { Card, CardContent, CardHeader, CardTitle } from \"@/components/ui/card\";\n\nexport default function Example() {\n  const [saved,setSaved] = useState(false);\n  return (<Card className=\"w-full max-w-sm\"><CardHeader><CardTitle>Team workspace</CardTitle></CardHeader><CardContent><p className=\"mb-4 text-sm text-slate-600\">Manage your team and project preferences.</p><Button onClick={()=>setSaved(true)}>{saved?\"Settings opened\":\"Manage settings\"}</Button></CardContent></Card>);\n}\n",
    "source": "import type { HTMLAttributes } from \"react\";\n\nexport function Card({ className = \"\", ...props }: HTMLAttributes<HTMLElement>) {\n  return <section {...props} className={`rounded-2xl border border-slate-200 bg-white text-slate-950 shadow-sm ${className}`} />;\n}\n\nexport function CardHeader({ className = \"\", ...props }: HTMLAttributes<HTMLDivElement>) {\n  return <div {...props} className={`space-y-1.5 p-6 ${className}`} />;\n}\n\nexport function CardTitle({ className = \"\", ...props }: HTMLAttributes<HTMLHeadingElement>) {\n  return <h2 {...props} className={`text-lg font-semibold tracking-tight ${className}`} />;\n}\n\nexport function CardDescription({ className = \"\", ...props }: HTMLAttributes<HTMLParagraphElement>) {\n  return <p {...props} className={`text-sm leading-6 text-slate-600 ${className}`} />;\n}\n\nexport function CardContent({ className = \"\", ...props }: HTMLAttributes<HTMLDivElement>) {\n  return <div {...props} className={`px-6 pb-6 ${className}`} />;\n}\n\nexport function CardFooter({ className = \"\", ...props }: HTMLAttributes<HTMLDivElement>) {\n  return <div {...props} className={`flex items-center gap-2 border-t border-slate-100 px-6 py-4 ${className}`} />;\n}\n",
    "api": "export function Card({ className = \"\", ...props }: HTMLAttributes<HTMLElement>)\n\nexport function CardHeader({ className = \"\", ...props }: HTMLAttributes<HTMLDivElement>)\n\nexport function CardTitle({ className = \"\", ...props }: HTMLAttributes<HTMLHeadingElement>)\n\nexport function CardDescription({ className = \"\", ...props }: HTMLAttributes<HTMLParagraphElement>)\n\nexport function CardContent({ className = \"\", ...props }: HTMLAttributes<HTMLDivElement>)\n\nexport function CardFooter({ className = \"\", ...props }: HTMLAttributes<HTMLDivElement>)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": [
      "button"
    ]
  },
  {
    "name": "input",
    "type": "registry:ui",
    "title": "Input",
    "description": "Accessible native text input with focus, disabled, and invalid states.",
    "files": [
      {
        "path": "registry/ui/input.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Input } from \"@/components/ui/input\";\n\nexport default function Example() {\n  const [name,setName] = useState(\"\");\n  return (<div className=\"w-full max-w-sm space-y-3\"><label className=\"text-sm font-medium\" htmlFor=\"name\">Profile name</label><Input id=\"name\" value={name} onChange={e=>setName(e.target.value)} placeholder=\"Ada Lovelace\"/><p role=\"status\" className=\"text-xs text-slate-600\">{name? \"Preview: \"+name:\"Enter your display name\"}</p></div>);\n}\n",
    "source": "import type { InputHTMLAttributes } from \"react\";\n\nexport interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}\n\nexport function Input({ className = \"\", type = \"text\", ...props }: InputProps) {\n  return (\n    <input\n      {...props}\n      type={type}\n      className={`flex h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus-visible:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-60 aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus-visible:ring-red-100 ${className}`}\n    />\n  );\n}\n\nexport default Input;\n",
    "api": "export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}\n\nexport function Input({ className = \"\", type = \"text\", ...props }: InputProps)",
    "note": "Pair the input with a label using htmlFor and id, or supply an accessible name.",
    "dependencies": []
  },
  {
    "name": "textarea",
    "type": "registry:ui",
    "title": "Textarea",
    "description": "Resizable native textarea with focus, disabled, and invalid states.",
    "files": [
      {
        "path": "registry/ui/textarea.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Textarea } from \"@/components/ui/textarea\";\n\nexport default function Example() {\n  const [bio,setBio] = useState(\"\");\n  return (<div className=\"w-full max-w-sm space-y-3\"><label className=\"text-sm font-medium\" htmlFor=\"bio\">Profile bio</label><Textarea id=\"bio\" value={bio} onChange={e=>setBio(e.target.value)} placeholder=\"Tell us about yourself…\"/><p role=\"status\" className=\"text-xs text-slate-600\">{bio.length} characters</p></div>);\n}\n",
    "source": "import type { TextareaHTMLAttributes } from \"react\";\n\nexport function Textarea({ className = \"\", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {\n  return (\n    <textarea\n      {...props}\n      className={`min-h-24 w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus-visible:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-60 aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus-visible:ring-red-100 ${className}`}\n    />\n  );\n}\n\nexport default Textarea;\n",
    "api": "export function Textarea({ className = \"\", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>)",
    "note": "Pair the textarea with a visible label. Native input events are forwarded.",
    "dependencies": []
  },
  {
    "name": "switch",
    "type": "registry:ui",
    "title": "Switch",
    "description": "Controlled or uncontrolled switch with labelled state and change callback.",
    "files": [
      {
        "path": "registry/ui/switch.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Switch } from \"@/components/ui/switch\";\n\nexport default function Example() {\n  const [enabled,setEnabled] = useState(false);\n  return (<div className=\"w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4\"><Switch label=\"Email notifications\" checked={enabled} onCheckedChange={setEnabled}/><p role=\"status\" className=\"mt-3 text-xs text-slate-600\">{enabled?\"Notifications enabled\":\"Notifications disabled\"}</p></div>);\n}\n",
    "source": "\"use client\";\n\nimport { useId, useState } from \"react\";\n\nexport interface SwitchProps {\n  label: string;\n  checked?: boolean;\n  defaultChecked?: boolean;\n  disabled?: boolean;\n  onCheckedChange?: (checked: boolean) => void;\n  className?: string;\n}\n\nexport function Switch({ label, checked, defaultChecked = false, disabled = false, onCheckedChange, className = \"\" }: SwitchProps) {\n  const id = useId();\n  const [internalChecked, setInternalChecked] = useState(defaultChecked);\n  const isControlled = checked !== undefined;\n  const isChecked = isControlled ? checked : internalChecked;\n\n  function toggle() {\n    if (disabled) return;\n    const next = !isChecked;\n    if (!isControlled) setInternalChecked(next);\n    onCheckedChange?.(next);\n  }\n\n  return (\n    <button\n      id={id}\n      type=\"button\"\n      role=\"switch\"\n      aria-label={label}\n      aria-checked={isChecked}\n      disabled={disabled}\n      onClick={toggle}\n      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${isChecked ? \"bg-slate-950\" : \"bg-slate-300\"} ${className}`}\n    >\n      <span aria-hidden=\"true\" className={`inline-block size-5 rounded-full bg-white shadow transition-transform ${isChecked ? \"translate-x-5\" : \"translate-x-0.5\"}`} />\n    </button>\n  );\n}\n\nexport default Switch;\n",
    "api": "export interface SwitchProps {\n  label: string;\n  checked?: boolean;\n  defaultChecked?: boolean;\n  disabled?: boolean;\n  onCheckedChange?: (checked: boolean) => void;\n  className?: string;\n}\n\nexport function Switch({ label, checked, defaultChecked = false, disabled = false, onCheckedChange, className = \"\" }: SwitchProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "tabs",
    "type": "registry:ui",
    "title": "Tabs",
    "description": "Controlled or uncontrolled tabs with roving focus and arrow-key navigation.",
    "files": [
      {
        "path": "registry/ui/tabs.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { Tabs } from \"@/components/ui/tabs\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-md\"><Tabs label=\"Profile sections\" defaultValue=\"overview\" tabs={[{value:\"overview\",label:\"Overview\",content:<p className=\"p-3 text-sm\">Your workspace at a glance.</p>},{value:\"details\",label:\"Details\",content:<p className=\"p-3 text-sm\">Profile settings and contact details.</p>}]}/></div>);\n}\n",
    "source": "\"use client\";\n\nimport { useId, useRef, useState, type ReactNode, type KeyboardEvent } from \"react\";\n\nexport interface TabItem {\n  value: string;\n  label: string;\n  content: ReactNode;\n  disabled?: boolean;\n}\n\nexport interface TabsProps {\n  tabs: TabItem[];\n  label: string;\n  value?: string;\n  defaultValue?: string;\n  onValueChange?: (value: string) => void;\n  className?: string;\n}\n\nexport function Tabs({ tabs, label, value, defaultValue, onValueChange, className = \"\" }: TabsProps) {\n  const id = useId();\n  const firstEnabled = tabs.find((tab) => !tab.disabled)?.value ?? \"\";\n  const [internalValue, setInternalValue] = useState(defaultValue ?? firstEnabled);\n  const selectedValue = value ?? internalValue;\n  const refs = useRef<Array<HTMLButtonElement | null>>([]);\n\n  function select(next: string) {\n    if (value === undefined) setInternalValue(next);\n    onValueChange?.(next);\n  }\n\n  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {\n    if (![\"ArrowRight\", \"ArrowLeft\", \"Home\", \"End\"].includes(event.key)) return;\n    event.preventDefault();\n    const enabled = tabs.map((tab, index) => ({ tab, index })).filter(({ tab }) => !tab.disabled);\n    const position = enabled.findIndex(({ index }) => index === currentIndex);\n    let nextPosition = position;\n    if (event.key === \"Home\") nextPosition = 0;\n    else if (event.key === \"End\") nextPosition = enabled.length - 1;\n    else if (event.key === \"ArrowRight\") nextPosition = (position + 1) % enabled.length;\n    else nextPosition = (position - 1 + enabled.length) % enabled.length;\n    const next = enabled[nextPosition];\n    if (next) {\n      refs.current[next.index]?.focus();\n      select(next.tab.value);\n    }\n  }\n\n  return (\n    <div className={className}>\n      <div role=\"tablist\" aria-label={label} className=\"flex gap-1 border-b border-slate-200\">\n        {tabs.map((tab, index) => {\n          const selected = tab.value === selectedValue;\n          return (\n            <button\n              key={tab.value}\n              ref={(element) => { refs.current[index] = element; }}\n              id={id + \"-tab-\" + tab.value}\n              type=\"button\"\n              role=\"tab\"\n              aria-selected={selected}\n              aria-controls={id + \"-panel-\" + tab.value}\n              tabIndex={selected ? 0 : -1}\n              disabled={tab.disabled}\n              onClick={() => select(tab.value)}\n              onKeyDown={(event) => onTabKeyDown(event, index)}\n              className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 ${selected ? \"border-slate-950 text-slate-950\" : \"border-transparent text-slate-600 hover:text-slate-950\"} disabled:opacity-40`}\n            >\n              {tab.label}\n            </button>\n          );\n        })}\n      </div>\n      {tabs.map((tab) => tab.value === selectedValue ? (\n        <div key={tab.value} id={id + \"-panel-\" + tab.value} role=\"tabpanel\" aria-labelledby={id + \"-tab-\" + tab.value} tabIndex={0} className=\"py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400\">\n          {tab.content}\n        </div>\n      ) : null)}\n    </div>\n  );\n}\n\nexport default Tabs;\n",
    "api": "export interface TabItem {\n  value: string;\n  label: string;\n  content: ReactNode;\n  disabled?: boolean;\n}\n\nexport interface TabsProps {\n  tabs: TabItem[];\n  label: string;\n  value?: string;\n  defaultValue?: string;\n  onValueChange?: (value: string) => void;\n  className?: string;\n}\n\nexport function Tabs({ tabs, label, value, defaultValue, onValueChange, className = \"\" }: TabsProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "accordion",
    "type": "registry:ui",
    "title": "Accordion item",
    "description": "Native details-based disclosure with built-in keyboard and screen-reader behavior.",
    "files": [
      {
        "path": "registry/ui/accordion.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { AccordionItem } from \"@/components/ui/accordion\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-md\"><AccordionItem title=\"How do I install this?\"><p className=\"text-sm\">Copy the install command into your React project.</p></AccordionItem><AccordionItem title=\"Can I customize it?\"><p className=\"text-sm\">Yes, edit Tailwind classes and props.</p></AccordionItem></div>);\n}\n",
    "source": "import type { ReactNode } from \"react\";\n\nexport interface AccordionItemProps {\n  title: string;\n  children: ReactNode;\n  defaultOpen?: boolean;\n  className?: string;\n}\n\nexport function AccordionItem({ title, children, defaultOpen = false, className = \"\" }: AccordionItemProps) {\n  return (\n    <details open={defaultOpen} className={`group border-b border-slate-200 ${className}`}>\n      <summary className=\"flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500\">\n        <span>{title}</span>\n        <span aria-hidden=\"true\" className=\"text-slate-500 transition-transform group-open:rotate-45\">＋</span>\n      </summary>\n      <div className=\"pb-4 text-sm leading-6 text-slate-600\">{children}</div>\n    </details>\n  );\n}\n\nexport default AccordionItem;\n",
    "api": "export interface AccordionItemProps {\n  title: string;\n  children: ReactNode;\n  defaultOpen?: boolean;\n  className?: string;\n}\n\nexport function AccordionItem({ title, children, defaultOpen = false, className = \"\" }: AccordionItemProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "progress",
    "type": "registry:ui",
    "title": "Progress",
    "description": "Clamped progress indicator with accessible name and value range.",
    "files": [
      {
        "path": "registry/ui/progress.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Feedback",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Slider } from \"@/components/ui/slider\";\nimport { Progress } from \"@/components/ui/progress\";\n\nexport default function Example() {\n  const [volume,setVolume] = useState(40);\n  return (<div className=\"w-full max-w-sm space-y-4\"><Progress value={volume} label=\"Upload progress\"/><Slider label=\"Progress\" min={0} max={100} value={volume} onValueChange={setVolume}/></div>);\n}\n",
    "source": "import type { HTMLAttributes } from \"react\";\n\nexport interface ProgressProps extends HTMLAttributes<HTMLDivElement> {\n  value: number;\n  max?: number;\n  label?: string;\n}\n\nexport function Progress({ value, max = 100, label = \"Progress\", className = \"\", ...props }: ProgressProps) {\n  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;\n  const safeValue = Number.isFinite(value) ? Math.min(safeMax, Math.max(0, value)) : 0;\n  const percentage = (safeValue / safeMax) * 100;\n\n  return (\n    <div\n      {...props}\n      role=\"progressbar\"\n      aria-label={label}\n      aria-valuemin={0}\n      aria-valuemax={safeMax}\n      aria-valuenow={safeValue}\n      className={`h-2 w-full overflow-hidden rounded-full bg-slate-200 ${className}`}\n    >\n      <div className=\"h-full rounded-full bg-indigo-600 transition-[width] duration-300\" style={{ width: percentage + \"%\" }} />\n    </div>\n  );\n}\n\nexport default Progress;\n",
    "api": "export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {\n  value: number;\n  max?: number;\n  label?: string;\n}\n\nexport function Progress({ value, max = 100, label = \"Progress\", className = \"\", ...props }: ProgressProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": [
      "slider"
    ]
  },
  {
    "name": "alert",
    "type": "registry:ui",
    "title": "Alert",
    "description": "Status or alert message with semantic tone variants.",
    "files": [
      {
        "path": "registry/ui/alert.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Feedback",
    "usage": "\"use client\";\nimport { Alert } from \"@/components/ui/alert\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-sm\"><Alert title=\"Connection ready\" variant=\"success\">All services are available.</Alert></div>);\n}\n",
    "source": "import type { HTMLAttributes, ReactNode } from \"react\";\n\nexport type AlertVariant = \"info\" | \"success\" | \"warning\" | \"danger\";\n\nexport interface AlertProps extends HTMLAttributes<HTMLDivElement> {\n  title: string;\n  children?: ReactNode;\n  variant?: AlertVariant;\n  role?: \"alert\" | \"status\";\n}\n\nconst variants: Record<AlertVariant, string> = {\n  info: \"border-sky-200 bg-sky-50 text-sky-950\",\n  success: \"border-emerald-200 bg-emerald-50 text-emerald-950\",\n  warning: \"border-amber-200 bg-amber-50 text-amber-950\",\n  danger: \"border-red-200 bg-red-50 text-red-950\",\n};\n\nexport function Alert({ title, children, variant = \"info\", role = \"status\", className = \"\", ...props }: AlertProps) {\n  return (\n    <div {...props} role={role} className={`rounded-xl border p-4 ${variants[variant]} ${className}`}>\n      <h3 className=\"font-semibold\">{title}</h3>\n      {children ? <div className=\"mt-1 text-sm leading-6 opacity-80\">{children}</div> : null}\n    </div>\n  );\n}\n\nexport default Alert;\n",
    "api": "export type AlertVariant = \"info\" | \"success\" | \"warning\" | \"danger\";\n\nexport interface AlertProps extends HTMLAttributes<HTMLDivElement> {\n  title: string;\n  children?: ReactNode;\n  variant?: AlertVariant;\n  role?: \"alert\" | \"status\";\n}\n\nexport function Alert({ title, children, variant = \"info\", role = \"status\", className = \"\", ...props }: AlertProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "dialog",
    "type": "registry:ui",
    "title": "Dialog",
    "description": "Native modal dialog with focus management, Escape handling, and controlled state support.",
    "files": [
      {
        "path": "registry/ui/dialog.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { Button } from \"@/components/ui/button\";\nimport { Input } from \"@/components/ui/input\";\nimport { Dialog } from \"@/components/ui/dialog\";\n\nexport default function Example() {\n  return (<Dialog title=\"Profile details\" description=\"Edit your profile information.\" trigger={<Button>Open dialog</Button>}><Input aria-label=\"Display name\" placeholder=\"Ada Lovelace\"/></Dialog>);\n}\n",
    "source": "\"use client\";\n\nimport { cloneElement, isValidElement, useEffect, useId, useRef, useState, type MouseEvent, type MouseEventHandler, type ReactElement, type ReactNode } from \"react\";\n\nexport interface DialogProps {\n  title: string;\n  description?: string;\n  trigger?: ReactNode;\n  children: ReactNode;\n  open?: boolean;\n  defaultOpen?: boolean;\n  onOpenChange?: (open: boolean) => void;\n  className?: string;\n}\n\ntype TriggerProps = { onClick?: MouseEventHandler };\n\nexport function Dialog({ title, description, trigger, children, open, defaultOpen = false, onOpenChange, className = \"\" }: DialogProps) {\n  const id = useId();\n  const dialogRef = useRef<HTMLDialogElement>(null);\n  const [internalOpen, setInternalOpen] = useState(defaultOpen);\n  const isControlled = open !== undefined;\n  const isOpen = isControlled ? open : internalOpen;\n\n  function setIsOpen(next: boolean) {\n    if (isOpen === next) return;\n    if (!isControlled) setInternalOpen(next);\n    onOpenChange?.(next);\n  }\n\n  function handleTriggerClick(event: MouseEvent) {\n    const triggerProps = isValidElement<TriggerProps>(trigger) ? trigger.props : undefined;\n    triggerProps?.onClick?.(event);\n    if (!event.defaultPrevented) setIsOpen(true);\n  }\n\n  const triggerNode = isValidElement(trigger)\n    ? cloneElement(trigger as ReactElement<TriggerProps>, { onClick: handleTriggerClick })\n    : trigger ?? <button type=\"button\" onClick={() => setIsOpen(true)} className=\"rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2\">Open dialog</button>;\n\n  useEffect(() => {\n    const element = dialogRef.current;\n    if (!element) return;\n    if (isOpen && !element.open) element.showModal();\n    if (!isOpen && element.open) element.close();\n  }, [isOpen]);\n\n  return (\n    <>\n      {triggerNode}\n      <dialog\n        ref={dialogRef}\n        aria-labelledby={id + \"-title\"}\n        aria-describedby={description ? id + \"-description\" : undefined}\n        onCancel={(event) => { event.preventDefault(); setIsOpen(false); }}\n        onClose={() => setIsOpen(false)}\n        className={`w-[min(32rem,calc(100%-2rem))] rounded-2xl border border-slate-200 bg-white p-0 text-slate-950 shadow-2xl backdrop:bg-slate-950/50 ${className}`}\n      >\n        <div className=\"space-y-2 p-6\">\n          <h2 id={id + \"-title\"} className=\"text-lg font-semibold\">{title}</h2>\n          {description ? <p id={id + \"-description\"} className=\"text-sm leading-6 text-slate-600\">{description}</p> : null}\n          <div className=\"pt-2\">{children}</div>\n          <div className=\"flex justify-end pt-4\">\n            <button type=\"button\" onClick={() => setIsOpen(false)} className=\"rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500\">Close</button>\n          </div>\n        </div>\n      </dialog>\n    </>\n  );\n}\n\nexport default Dialog;\n",
    "api": "export interface DialogProps {\n  title: string;\n  description?: string;\n  trigger?: ReactNode;\n  children: ReactNode;\n  open?: boolean;\n  defaultOpen?: boolean;\n  onOpenChange?: (open: boolean) => void;\n  className?: string;\n}\n\nexport function Dialog({ title, description, trigger, children, open, defaultOpen = false, onOpenChange, className = \"\" }: DialogProps)",
    "note": "The modal uses native dialog. Supply a meaningful title, and use open/onOpenChange for controlled behavior.",
    "dependencies": [
      "button",
      "input"
    ]
  },
  {
    "name": "empty-state",
    "type": "registry:ui",
    "title": "Empty state",
    "description": "Composable empty-state layout with optional icon and action slot.",
    "files": [
      {
        "path": "registry/ui/empty-state.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Feedback",
    "usage": "\"use client\";\nimport { EmptyState } from \"@/components/ui/empty-state\";\n\nexport default function Example() {\n  return (<EmptyState title=\"No results\" description=\"Try a different search or clear your filters.\"/>);\n}\n",
    "source": "import type { ReactNode } from \"react\";\n\nexport interface EmptyStateProps {\n  title: string;\n  description: string;\n  icon?: ReactNode;\n  action?: ReactNode;\n  className?: string;\n}\n\nexport function EmptyState({ title, description, icon, action, className = \"\" }: EmptyStateProps) {\n  return (\n    <section className={`flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center ${className}`}>\n      {icon ? <div aria-hidden=\"true\" className=\"mb-4 grid size-12 place-items-center rounded-full bg-white text-xl text-slate-700 shadow-sm\">{icon}</div> : null}\n      <h2 className=\"text-base font-semibold text-slate-950\">{title}</h2>\n      <p className=\"mt-2 max-w-sm text-sm leading-6 text-slate-600\">{description}</p>\n      {action ? <div className=\"mt-5\">{action}</div> : null}\n    </section>\n  );\n}\n\nexport default EmptyState;\n",
    "api": "export interface EmptyStateProps {\n  title: string;\n  description: string;\n  icon?: ReactNode;\n  action?: ReactNode;\n  className?: string;\n}\n\nexport function EmptyState({ title, description, icon, action, className = \"\" }: EmptyStateProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "skeleton",
    "type": "registry:ui",
    "title": "Skeleton",
    "description": "Reduced-motion-aware loading placeholder.",
    "files": [
      {
        "path": "registry/ui/skeleton.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Feedback",
    "usage": "\"use client\";\nimport { Skeleton } from \"@/components/ui/skeleton\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4\"><div className=\"flex gap-3\"><Skeleton className=\"h-12 w-12 rounded-full\"/><div className=\"flex-1 space-y-2\"><Skeleton className=\"h-4 w-3/4\"/><Skeleton className=\"h-3 w-1/2\"/></div></div><Skeleton className=\"h-20 w-full\"/></div>);\n}\n",
    "source": "import type { HTMLAttributes } from \"react\";\n\nexport function Skeleton({ className = \"\", ...props }: HTMLAttributes<HTMLDivElement>) {\n  return <div {...props} aria-hidden=\"true\" className={`animate-pulse rounded-lg bg-slate-200 motion-reduce:animate-none ${className}`} />;\n}\n\nexport default Skeleton;\n",
    "api": "export function Skeleton({ className = \"\", ...props }: HTMLAttributes<HTMLDivElement>)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "separator",
    "type": "registry:ui",
    "title": "Separator",
    "description": "Horizontal or vertical decorative or semantic separator.",
    "files": [
      {
        "path": "registry/ui/separator.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { Separator } from \"@/components/ui/separator\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4\"><p className=\"text-sm font-semibold\">Workspace</p><p className=\"text-xs text-slate-600\">Your general settings</p><Separator className=\"my-4\"/><p className=\"text-sm font-semibold\">Preferences</p></div>);\n}\n",
    "source": "import type { HTMLAttributes } from \"react\";\n\nexport interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {\n  orientation?: \"horizontal\" | \"vertical\";\n  decorative?: boolean;\n}\n\nexport function Separator({ orientation = \"horizontal\", decorative = true, className = \"\", ...props }: SeparatorProps) {\n  const vertical = orientation === \"vertical\";\n  return (\n    <div\n      {...props}\n      role={decorative ? \"none\" : \"separator\"}\n      aria-orientation={decorative ? undefined : orientation}\n      className={`shrink-0 bg-slate-200 ${vertical ? \"h-full w-px\" : \"h-px w-full\"} ${className}`}\n    />\n  );\n}\n\nexport default Separator;\n",
    "api": "export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {\n  orientation?: \"horizontal\" | \"vertical\";\n  decorative?: boolean;\n}\n\nexport function Separator({ orientation = \"horizontal\", decorative = true, className = \"\", ...props }: SeparatorProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "checkbox",
    "type": "registry:ui",
    "title": "Checkbox",
    "description": "Controlled or uncontrolled native checkbox with an accessible label.",
    "files": [
      {
        "path": "registry/ui/checkbox.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Checkbox } from \"@/components/ui/checkbox\";\n\nexport default function Example() {\n  const [checked,setChecked] = useState(false);\n  return (<div className=\"w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4\"><Checkbox label=\"Accept terms\" checked={checked} onCheckedChange={setChecked}/><p role=\"status\" className=\"mt-3 text-xs text-slate-600\">{checked?\"Accepted\":\"Awaiting consent\"}</p></div>);\n}\n",
    "source": "\"use client\";\n\nimport { useState } from \"react\";\n\nexport interface CheckboxProps {\n  label: string;\n  checked?: boolean;\n  defaultChecked?: boolean;\n  disabled?: boolean;\n  onCheckedChange?: (checked: boolean) => void;\n  className?: string;\n}\n\nexport function Checkbox({ label, checked, defaultChecked = false, disabled = false, onCheckedChange, className = \"\" }: CheckboxProps) {\n  const [internalChecked, setInternalChecked] = useState(defaultChecked);\n  const isControlled = checked !== undefined;\n  const value = isControlled ? checked : internalChecked;\n\n  return (\n    <label className={`inline-flex items-center gap-2 text-sm text-slate-900 ${disabled ? \"cursor-not-allowed opacity-50\" : \"cursor-pointer\"} ${className}`}>\n      <input\n        type=\"checkbox\"\n        checked={value}\n        disabled={disabled}\n        onChange={(event) => {\n          const next = event.target.checked;\n          if (!isControlled) setInternalChecked(next);\n          onCheckedChange?.(next);\n        }}\n        className=\"size-4 rounded border-slate-300 accent-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2\"\n      />\n      <span>{label}</span>\n    </label>\n  );\n}\n\nexport default Checkbox;\n",
    "api": "export interface CheckboxProps {\n  label: string;\n  checked?: boolean;\n  defaultChecked?: boolean;\n  disabled?: boolean;\n  onCheckedChange?: (checked: boolean) => void;\n  className?: string;\n}\n\nexport function Checkbox({ label, checked, defaultChecked = false, disabled = false, onCheckedChange, className = \"\" }: CheckboxProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "select",
    "type": "registry:ui",
    "title": "Select",
    "description": "Native select control with consistent focus, disabled, and option styling.",
    "files": [
      {
        "path": "registry/ui/select.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Select } from \"@/components/ui/select\";\n\nexport default function Example() {\n  const [selected,setSelected] = useState(\"west\");\n  return (<div className=\"w-full max-w-sm space-y-3\"><label htmlFor=\"region\" className=\"text-sm font-medium\">Region</label><Select id=\"region\" value={selected} onChange={e=>setSelected(e.target.value)}><option value=\"east\">East</option><option value=\"west\">West</option><option value=\"central\">Central</option></Select><p role=\"status\" className=\"text-xs text-slate-600\">Selected: {selected}</p></div>);\n}\n",
    "source": "import type { SelectHTMLAttributes } from \"react\";\n\nexport function Select({ className = \"\", children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {\n  return (\n    <select\n      {...props}\n      className={`h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 shadow-sm outline-none focus-visible:border-slate-500 focus-visible:ring-2 focus-visible:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}\n    >\n      {children}\n    </select>\n  );\n}\n\nexport default Select;\n",
    "api": "export function Select({ className = \"\", children, ...props }: SelectHTMLAttributes<HTMLSelectElement>)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "radio-group",
    "type": "registry:ui",
    "title": "Radio group",
    "description": "Accessible single-choice group with controlled or uncontrolled state.",
    "files": [
      {
        "path": "registry/ui/radio-group.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { RadioGroup } from \"@/components/ui/radio-group\";\n\nexport default function Example() {\n  const [speed,setSpeed] = useState(\"standard\");\n  return (<div className=\"w-full max-w-sm rounded-xl border border-slate-200 bg-white p-4\"><RadioGroup label=\"Delivery speed\" name=\"speed\" options={[{value:\"standard\",label:\"Standard\"},{value:\"express\",label:\"Express\"}]} value={speed} onValueChange={setSpeed}/></div>);\n}\n",
    "source": "\"use client\";\n\nimport { useState } from \"react\";\n\nexport interface RadioOption {\n  value: string;\n  label: string;\n  disabled?: boolean;\n}\n\nexport interface RadioGroupProps {\n  label: string;\n  name: string;\n  options: RadioOption[];\n  value?: string;\n  defaultValue?: string;\n  onValueChange?: (value: string) => void;\n  className?: string;\n}\n\nexport function RadioGroup({ label, name, options, value, defaultValue = \"\", onValueChange, className = \"\" }: RadioGroupProps) {\n  const [internalValue, setInternalValue] = useState(defaultValue);\n  const isControlled = value !== undefined;\n  const selected = isControlled ? value : internalValue;\n\n  return (\n    <fieldset className={`space-y-2 ${className}`}>\n      <legend className=\"mb-2 text-sm font-medium text-slate-950\">{label}</legend>\n      {options.map((option) => (\n        <label key={option.value} className={`flex items-center gap-2 text-sm ${option.disabled ? \"cursor-not-allowed opacity-50\" : \"cursor-pointer\"}`}>\n          <input\n            type=\"radio\"\n            name={name}\n            value={option.value}\n            checked={selected === option.value}\n            disabled={option.disabled}\n            onChange={() => {\n              if (!isControlled) setInternalValue(option.value);\n              onValueChange?.(option.value);\n            }}\n            className=\"size-4 accent-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2\"\n          />\n          <span>{option.label}</span>\n        </label>\n      ))}\n    </fieldset>\n  );\n}\n\nexport default RadioGroup;\n",
    "api": "export interface RadioOption {\n  value: string;\n  label: string;\n  disabled?: boolean;\n}\n\nexport interface RadioGroupProps {\n  label: string;\n  name: string;\n  options: RadioOption[];\n  value?: string;\n  defaultValue?: string;\n  onValueChange?: (value: string) => void;\n  className?: string;\n}\n\nexport function RadioGroup({ label, name, options, value, defaultValue = \"\", onValueChange, className = \"\" }: RadioGroupProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "slider",
    "type": "registry:ui",
    "title": "Slider",
    "description": "Native range input with accessible label, bounds, step, and live value.",
    "files": [
      {
        "path": "registry/ui/slider.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Slider } from \"@/components/ui/slider\";\n\nexport default function Example() {\n  const [volume,setVolume] = useState(40);\n  return (<div className=\"w-full max-w-sm space-y-2\"><Slider label=\"Volume\" min={0} max={100} value={volume} onValueChange={setVolume}/><p className=\"text-sm text-slate-600\" role=\"status\">{volume}%</p></div>);\n}\n",
    "source": "\"use client\";\n\nimport { useState, type ChangeEvent } from \"react\";\n\nexport interface SliderProps {\n  label: string;\n  min?: number;\n  max?: number;\n  step?: number;\n  value?: number;\n  defaultValue?: number;\n  disabled?: boolean;\n  onValueChange?: (value: number) => void;\n  className?: string;\n}\n\nexport function Slider({ label, min = 0, max = 100, step = 1, value, defaultValue = 50, disabled = false, onValueChange, className = \"\" }: SliderProps) {\n  const [internalValue, setInternalValue] = useState(defaultValue);\n  const isControlled = value !== undefined;\n  const currentValue = isControlled ? value : internalValue;\n\n  function handleChange(event: ChangeEvent<HTMLInputElement>) {\n    const next = Number(event.target.value);\n    if (!isControlled) setInternalValue(next);\n    onValueChange?.(next);\n  }\n\n  return (\n    <label className={`grid gap-2 text-sm text-slate-900 ${className}`}>\n      <span className=\"flex justify-between gap-4\"><span>{label}</span><output>{currentValue}</output></span>\n      <input\n        type=\"range\"\n        aria-label={label}\n        min={min}\n        max={max}\n        step={step}\n        value={currentValue}\n        disabled={disabled}\n        onChange={handleChange}\n        className=\"h-2 w-full cursor-pointer accent-indigo-600 disabled:cursor-not-allowed disabled:opacity-50\"\n      />\n    </label>\n  );\n}\n\nexport default Slider;\n",
    "api": "export interface SliderProps {\n  label: string;\n  min?: number;\n  max?: number;\n  step?: number;\n  value?: number;\n  defaultValue?: number;\n  disabled?: boolean;\n  onValueChange?: (value: number) => void;\n  className?: string;\n}\n\nexport function Slider({ label, min = 0, max = 100, step = 1, value, defaultValue = 50, disabled = false, onValueChange, className = \"\" }: SliderProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "avatar",
    "type": "registry:ui",
    "title": "Avatar",
    "description": "Image avatar with accessible alt text and an initials fallback.",
    "files": [
      {
        "path": "registry/ui/avatar.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { Avatar } from \"@/components/ui/avatar\";\n\nexport default function Example() {\n  return (<div className=\"flex items-center gap-3\"><Avatar name=\"Ada Lovelace\"/><Avatar name=\"Grace Hopper\"/><Avatar name=\"Alan Turing\"/></div>);\n}\n",
    "source": "\"use client\";\n\nimport { useState } from \"react\";\n\nexport interface AvatarProps {\n  name: string;\n  src?: string;\n  size?: \"sm\" | \"md\" | \"lg\";\n  className?: string;\n}\n\nconst sizes = { sm: \"size-8 text-xs\", md: \"size-10 text-sm\", lg: \"size-14 text-lg\" };\n\nexport function Avatar({ name, src, size = \"md\", className = \"\" }: AvatarProps) {\n  const [failed, setFailed] = useState(false);\n  const initials = name.trim().split(/\\s+/).slice(0, 2).map((part) => part.charAt(0)).join(\"\").toUpperCase() || \"?\";\n\n  return (\n    <span className={`relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-slate-100 font-semibold text-slate-700 ring-1 ring-slate-200 ${sizes[size]} ${className}`}>\n      {src && !failed ? <img src={src} alt={name} onError={() => setFailed(true)} className=\"absolute inset-0 size-full object-cover\" /> : null}\n      <span aria-hidden={Boolean(src && !failed)}>{initials}</span>\n      {!src || failed ? <span className=\"sr-only\">{name}</span> : null}\n    </span>\n  );\n}\n\nexport default Avatar;\n",
    "api": "export interface AvatarProps {\n  name: string;\n  src?: string;\n  size?: \"sm\" | \"md\" | \"lg\";\n  className?: string;\n}\n\nexport function Avatar({ name, src, size = \"md\", className = \"\" }: AvatarProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "breadcrumb",
    "type": "registry:ui",
    "title": "Breadcrumb",
    "description": "Responsive navigation trail with current-page semantics.",
    "files": [
      {
        "path": "registry/ui/breadcrumb.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { Breadcrumb } from \"@/components/ui/breadcrumb\";\n\nexport default function Example() {\n  return (<Breadcrumb items={[{label:\"Home\",href:\"#home\"},{label:\"Projects\",href:\"#projects\"},{label:\"Settings\"}]}/>);\n}\n",
    "source": "import type { ReactNode } from \"react\";\n\nexport interface BreadcrumbItem {\n  label: string;\n  href?: string;\n}\n\nexport interface BreadcrumbProps {\n  items: BreadcrumbItem[];\n  label?: string;\n  separator?: ReactNode;\n  className?: string;\n}\n\nexport function Breadcrumb({ items, label = \"Breadcrumb\", separator = \"/\", className = \"\" }: BreadcrumbProps) {\n  return (\n    <nav aria-label={label} className={className}>\n      <ol className=\"flex flex-wrap items-center gap-2 text-sm text-slate-600\">\n        {items.map((item, index) => {\n          const current = index === items.length - 1;\n          return (\n            <li key={item.label + index} className=\"inline-flex items-center gap-2\">\n              {current || !item.href\n                ? <span aria-current={current ? \"page\" : undefined} className={current ? \"font-medium text-slate-950\" : \"\"}>{item.label}</span>\n                : <a href={item.href} className=\"rounded-sm hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500\">{item.label}</a>}\n              {!current ? <span aria-hidden=\"true\" className=\"text-slate-400\">{separator}</span> : null}\n            </li>\n          );\n        })}\n      </ol>\n    </nav>\n  );\n}\n\nexport default Breadcrumb;\n",
    "api": "export interface BreadcrumbItem {\n  label: string;\n  href?: string;\n}\n\nexport interface BreadcrumbProps {\n  items: BreadcrumbItem[];\n  label?: string;\n  separator?: ReactNode;\n  className?: string;\n}\n\nexport function Breadcrumb({ items, label = \"Breadcrumb\", separator = \"/\", className = \"\" }: BreadcrumbProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "table",
    "type": "registry:ui",
    "title": "Table",
    "description": "Composable semantic table pieces with scroll handling and scoped column headings.",
    "files": [
      {
        "path": "registry/ui/table.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { Table, TableCaption, TableHeader, TableBody, TableRow, TableHead, TableCell } from \"@/components/ui/table\";\nimport { Badge } from \"@/components/ui/badge\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-md\"><Table aria-label=\"Recent activity\"><TableCaption>Recent activity</TableCaption><TableHeader><TableRow><TableHead>Event</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Profile updated</TableCell><TableCell><Badge variant=\"success\">Done</Badge></TableCell></TableRow><TableRow><TableCell>Release review</TableCell><TableCell><Badge variant=\"warning\">Pending</Badge></TableCell></TableRow></TableBody></Table></div>);\n}\n",
    "source": "import type { TableHTMLAttributes, HTMLAttributes, ThHTMLAttributes, TdHTMLAttributes } from \"react\";\n\nexport function Table({ className = \"\", ...props }: TableHTMLAttributes<HTMLTableElement>) {\n  return <div className=\"w-full overflow-x-auto\"><table {...props} className={`w-full caption-bottom border-collapse text-sm ${className}`} /></div>;\n}\n\nexport function TableCaption({ className = \"\", ...props }: HTMLAttributes<HTMLTableCaptionElement>) {\n  return <caption {...props} className={`mt-3 text-left text-xs text-slate-600 ${className}`} />;\n}\n\nexport function TableHeader({ className = \"\", ...props }: HTMLAttributes<HTMLTableSectionElement>) {\n  return <thead {...props} className={`border-b border-slate-200 ${className}`} />;\n}\n\nexport function TableBody({ className = \"\", ...props }: HTMLAttributes<HTMLTableSectionElement>) {\n  return <tbody {...props} className={`[&_tr:last-child]:border-0 ${className}`} />;\n}\n\nexport function TableRow({ className = \"\", ...props }: HTMLAttributes<HTMLTableRowElement>) {\n  return <tr {...props} className={`border-b border-slate-200 transition-colors hover:bg-slate-50 ${className}`} />;\n}\n\nexport function TableHead({ className = \"\", scope = \"col\", ...props }: ThHTMLAttributes<HTMLTableCellElement>) {\n  return <th {...props} scope={scope} className={`h-11 px-3 text-left align-middle font-medium text-slate-600 ${className}`} />;\n}\n\nexport function TableCell({ className = \"\", ...props }: TdHTMLAttributes<HTMLTableCellElement>) {\n  return <td {...props} className={`p-3 align-middle text-slate-800 ${className}`} />;\n}\n",
    "api": "export function Table({ className = \"\", ...props }: TableHTMLAttributes<HTMLTableElement>)\n\nexport function TableCaption({ className = \"\", ...props }: HTMLAttributes<HTMLTableCaptionElement>)\n\nexport function TableHeader({ className = \"\", ...props }: HTMLAttributes<HTMLTableSectionElement>)\n\nexport function TableBody({ className = \"\", ...props }: HTMLAttributes<HTMLTableSectionElement>)\n\nexport function TableRow({ className = \"\", ...props }: HTMLAttributes<HTMLTableRowElement>)\n\nexport function TableHead({ className = \"\", scope = \"col\", ...props }: ThHTMLAttributes<HTMLTableCellElement>)\n\nexport function TableCell({ className = \"\", ...props }: TdHTMLAttributes<HTMLTableCellElement>)",
    "note": "Use TableCaption, TableHeader and TableHead to identify the data and columns.",
    "dependencies": [
      "badge"
    ]
  },
  {
    "name": "pagination",
    "type": "registry:ui",
    "title": "Pagination",
    "description": "Controlled previous/next pager with range clamping and live page status.",
    "files": [
      {
        "path": "registry/ui/pagination.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Pagination } from \"@/components/ui/pagination\";\n\nexport default function Example() {\n  const [page,setPage] = useState(1);\n  return (<Pagination page={page} pageCount={5} onPageChange={setPage}/>);\n}\n",
    "source": "\"use client\";\n\nexport interface PaginationProps {\n  page: number;\n  pageCount: number;\n  onPageChange: (page: number) => void;\n  label?: string;\n  className?: string;\n}\n\nexport function Pagination({ page, pageCount, onPageChange, label = \"Pagination\", className = \"\" }: PaginationProps) {\n  const count = Math.max(1, Math.floor(pageCount));\n  const current = Math.min(count, Math.max(1, Math.floor(page)));\n\n  return (\n    <nav aria-label={label} className={`flex items-center gap-2 ${className}`}>\n      <button type=\"button\" disabled={current <= 1} onClick={() => onPageChange(current - 1)} className=\"rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40\">Previous</button>\n      <span aria-live=\"polite\" className=\"min-w-20 text-center text-sm text-slate-600\">Page {current} of {count}</span>\n      <button type=\"button\" disabled={current >= count} onClick={() => onPageChange(current + 1)} className=\"rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40\">Next</button>\n    </nav>\n  );\n}\n\nexport default Pagination;\n",
    "api": "export interface PaginationProps {\n  page: number;\n  pageCount: number;\n  onPageChange: (page: number) => void;\n  label?: string;\n  className?: string;\n}\n\nexport function Pagination({ page, pageCount, onPageChange, label = \"Pagination\", className = \"\" }: PaginationProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "tooltip",
    "type": "registry:ui",
    "title": "Tooltip",
    "description": "Focusable tooltip trigger that also appears on hover.",
    "files": [
      {
        "path": "registry/ui/tooltip.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { Button } from \"@/components/ui/button\";\nimport { Tooltip } from \"@/components/ui/tooltip\";\n\nexport default function Example() {\n  return (<Tooltip content=\"See more information\"><Button variant=\"outline\">Hover or focus</Button></Tooltip>);\n}\n",
    "source": "import { useId, type ReactNode } from \"react\";\n\nexport interface TooltipProps {\n  content: string;\n  children: ReactNode;\n  className?: string;\n}\n\nexport function Tooltip({ content, children, className = \"\" }: TooltipProps) {\n  const id = useId();\n  return (\n    <span tabIndex={0} aria-describedby={id} className={`group relative inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 ${className}`}>\n      {children}\n      <span id={id} role=\"tooltip\" className=\"pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-950 px-2 py-1 text-xs text-white opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100\">{content}</span>\n    </span>\n  );\n}\n\nexport default Tooltip;\n",
    "api": "export interface TooltipProps {\n  content: string;\n  children: ReactNode;\n  className?: string;\n}\n\nexport function Tooltip({ content, children, className = \"\" }: TooltipProps)",
    "note": "Provide important information outside the tooltip too; it is supplemental.",
    "dependencies": [
      "button"
    ]
  },
  {
    "name": "toast",
    "type": "registry:ui",
    "title": "Toast",
    "description": "Dismissible live status card with visual intent variants.",
    "files": [
      {
        "path": "registry/ui/toast.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Feedback",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Button } from \"@/components/ui/button\";\nimport { Toast } from \"@/components/ui/toast\";\n\nexport default function Example() {\n  const [toast,setToast] = useState(true);\n  return (toast?<Toast title=\"Changes saved\" onDismiss={()=>setToast(false)}/>:<Button onClick={()=>setToast(true)}>Show notification</Button>);\n}\n",
    "source": "import type { ReactNode } from \"react\";\n\nexport type ToastVariant = \"info\" | \"success\" | \"warning\" | \"danger\";\n\nexport interface ToastProps {\n  title: string;\n  description?: ReactNode;\n  variant?: ToastVariant;\n  onDismiss?: () => void;\n  className?: string;\n}\n\nconst variants: Record<ToastVariant, string> = {\n  info: \"border-sky-200 bg-white text-slate-950\",\n  success: \"border-emerald-200 bg-white text-slate-950\",\n  warning: \"border-amber-200 bg-white text-slate-950\",\n  danger: \"border-red-200 bg-white text-slate-950\",\n};\n\nexport function Toast({ title, description, variant = \"info\", onDismiss, className = \"\" }: ToastProps) {\n  return (\n    <div role=\"status\" aria-live=\"polite\" className={`flex max-w-sm items-start gap-4 rounded-xl border p-4 shadow-lg ${variants[variant]} ${className}`}>\n      <div className=\"min-w-0 flex-1\">\n        <p className=\"text-sm font-semibold\">{title}</p>\n        {description ? <div className=\"mt-1 text-sm text-slate-600\">{description}</div> : null}\n      </div>\n      {onDismiss ? <button type=\"button\" aria-label=\"Dismiss notification\" onClick={onDismiss} className=\"rounded p-1 text-slate-500 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500\">×</button> : null}\n    </div>\n  );\n}\n\nexport default Toast;\n",
    "api": "export type ToastVariant = \"info\" | \"success\" | \"warning\" | \"danger\";\n\nexport interface ToastProps {\n  title: string;\n  description?: ReactNode;\n  variant?: ToastVariant;\n  onDismiss?: () => void;\n  className?: string;\n}\n\nexport function Toast({ title, description, variant = \"info\", onDismiss, className = \"\" }: ToastProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": [
      "button"
    ]
  },
  {
    "name": "orb-presence",
    "type": "registry:ui",
    "title": "Orb Presence",
    "description": "Animated AI assistant state orb with pause/resume controls, reduced-motion support, and live status text.",
    "files": [
      {
        "path": "registry/ui/orb-presence.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport { OrbPresence } from \"@/components/ui/orb-presence\";\n\nexport default function Example() {\n  return (<OrbPresence/>);\n}\n",
    "source": "\"use client\";\n\nimport { useState } from \"react\";\n\nexport interface OrbPresenceProps {\n  name?: string;\n  initialState?: \"thinking\" | \"ready\";\n  className?: string;\n}\n\nexport function OrbPresence({ name = \"Aster\", initialState = \"thinking\", className = \"\" }: OrbPresenceProps) {\n  const [thinking, setThinking] = useState(initialState === \"thinking\");\n  return (\n    <section aria-label={name + \" assistant status\"} className={`relative isolate mx-auto max-w-md overflow-hidden rounded-[28px] border border-white/10 bg-[#10131d] px-6 py-7 text-white shadow-2xl ${className}`}>\n      <style>{`@keyframes orb-breathe{0%,100%{transform:scale(.94);filter:hue-rotate(0deg)}50%{transform:scale(1.06);filter:hue-rotate(18deg)}}@keyframes orb-orbit{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.orb-presence-core,.orb-presence-ring{animation:none!important}}`}</style>\n      <div className=\"flex items-center justify-between\">\n        <div><p className=\"text-sm font-semibold tracking-tight\">{name}</p><p className=\"mt-1 text-xs text-slate-400\">Private workspace</p></div>\n        <span className=\"flex items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-xs text-slate-300\"><i aria-hidden=\"true\" className={`size-1.5 rounded-full ${thinking ? \"bg-cyan-300 shadow-[0_0_10px_#67e8f9]\" : \"bg-emerald-300\"}`} />{thinking ? \"Working\" : \"Ready\"}</span>\n      </div>\n      <div aria-hidden=\"true\" className=\"relative mx-auto my-5 grid size-44 place-items-center\">\n        <div className=\"orb-presence-ring absolute inset-2 rounded-full border border-cyan-200/20\" style={{ animation: thinking ? \"orb-orbit 18s linear infinite\" : \"none\" }} />\n        <div className=\"absolute inset-5 rounded-full bg-cyan-400/10 blur-2xl\" />\n        <div className=\"orb-presence-core relative size-28 rounded-[40%_60%_55%_45%/44%_42%_58%_56%] bg-[radial-gradient(circle_at_32%_26%,#f0feff_0%,#7ee7ff_7%,#9c8cff_26%,#6444b6_52%,#1f2445_78%)] shadow-[inset_-12px_-16px_28px_#080b18,inset_8px_8px_20px_#ffffff55,0_0_55px_#7368ff55]\" style={{ animation: thinking ? \"orb-breathe 4s ease-in-out infinite\" : \"none\" }} />\n      </div>\n      <div className=\"flex items-end justify-between gap-4 border-t border-white/10 pt-4\">\n        <div aria-live=\"polite\"><p className=\"text-sm font-medium\">{thinking ? \"Thinking through your request\" : \"Ready when you are\"}</p><p className=\"mt-1 text-xs text-slate-400\">Your conversation stays in this workspace.</p></div>\n        <button type=\"button\" aria-pressed={thinking} onClick={() => setThinking(value => !value)} className=\"shrink-0 rounded-full bg-white px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10131d]\">{thinking ? \"Pause\" : \"Resume\"}</button>\n      </div>\n    </section>\n  );\n}\n\nexport default OrbPresence;\n",
    "api": "export interface OrbPresenceProps {\n  name?: string;\n  initialState?: \"thinking\" | \"ready\";\n  className?: string;\n}\n\nexport function OrbPresence({ name = \"Aster\", initialState = \"thinking\", className = \"\" }: OrbPresenceProps)",
    "note": "Use initialState to indicate starting presence. It is a local interactive visual, not an AI service.",
    "dependencies": []
  },
  {
    "name": "bento-workspace",
    "type": "registry:ui",
    "title": "Bento Workspace",
    "description": "Asymmetric responsive workspace dashboard with varied information density and task progress.",
    "files": [
      {
        "path": "registry/ui/bento-workspace.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { BentoWorkspace } from \"@/components/ui/bento-workspace\";\n\nexport default function Example() {\n  return (<BentoWorkspace/>);\n}\n",
    "source": "import type { ReactNode } from \"react\";\n\nexport interface WorkspaceData {\n  project: string;\n  headline: string;\n  progress: number;\n  history: number[];\n  focusTime: string;\n  focusChange: string;\n  reviewTitle: string;\n  reviewTime: string;\n  noteInitials: string;\n  note: string;\n  nextTask: string;\n  taskCount: number;\n}\n\nconst defaults: WorkspaceData = {\n  project: \"Northstar\",\n  headline: \"A clearer view of the work ahead.\",\n  progress: 68,\n  history: [30, 52, 38, 75, 58, 90, 68],\n  focusTime: \"4h 20m\",\n  focusChange: \"↑ 32 min from last week\",\n  reviewTitle: \"Product direction\",\n  reviewTime: \"Today · 2:30 PM\",\n  noteInitials: \"AL\",\n  note: \"Ada left a comment\",\n  nextTask: \"Review the launch checklist\",\n  taskCount: 3,\n};\n\nexport interface BentoWorkspaceProps {\n  title?: string;\n  data?: Partial<WorkspaceData>;\n  action?: ReactNode;\n  className?: string;\n}\n\nconst clamp = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;\n\nexport function BentoWorkspace({ title = \"Monday, in focus\", data, action, className = \"\" }: BentoWorkspaceProps) {\n  const workspace = { ...defaults, ...data };\n  const progress = clamp(workspace.progress);\n  const history = workspace.history.slice(-12).map(clamp);\n  return (\n    <section aria-label=\"Workspace overview\" className={`mx-auto max-w-4xl space-y-5 rounded-[30px] bg-[#f4f3ee] p-4 text-[#191b1d] sm:p-6 ${className}`}>\n      <header className=\"flex flex-wrap items-end justify-between gap-4 px-1\">\n        <div className=\"min-w-0\"><p className=\"text-xs font-medium text-[#62665d]\">Workspace / Overview</p><h2 className=\"mt-1 break-words text-2xl font-semibold tracking-[-.04em] sm:text-3xl\">{title}</h2></div>\n        {action}\n      </header>\n      <div className=\"grid gap-3 md:grid-cols-12 md:auto-rows-[minmax(116px,auto)]\">\n        <article className=\"flex min-h-[240px] min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-[22px] bg-[#c9f27b] p-5 md:col-span-7 md:row-span-2\">\n          <div><p className=\"text-xs font-semibold uppercase text-[#35451f]\">Project / {workspace.project}</p><h3 className=\"mt-3 max-w-sm break-words text-3xl font-semibold leading-[.98] tracking-[-.055em]\">{workspace.headline}</h3></div>\n          <div className=\"flex flex-wrap items-end justify-between gap-3\"><div><p className=\"text-xs text-[#3f5028]\">This week</p><p className=\"mt-1 text-2xl font-semibold\">{progress}%</p></div><div aria-label=\"Weekly progress\" role=\"progressbar\" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className=\"flex h-12 min-w-0 max-w-[65%] flex-1 items-end justify-end gap-1\">{(history.length ? history : [progress]).map((height,index,values)=><span key={index} aria-hidden=\"true\" className={`w-3 min-w-0 rounded-t-full ${index===values.length-1?\"bg-[#26352a]\":\"bg-[#526344]/35\"}`} style={{height:height+\"%\"}} />)}</div></div>\n        </article>\n        <article className=\"flex min-w-0 flex-col justify-between rounded-[22px] bg-[#202c29] p-5 text-white md:col-span-5\">\n          <p className=\"text-xs text-white/60\">Focus time</p><div><p className=\"break-words text-4xl font-semibold tracking-[-.06em]\">{workspace.focusTime}</p><p className=\"mt-1 text-xs text-white/55\">{workspace.focusChange}</p></div>\n        </article>\n        <article className=\"flex min-w-0 items-center justify-between gap-3 rounded-[22px] bg-white p-5 md:col-span-5\">\n          <div className=\"min-w-0\"><p className=\"text-xs text-[#62665d]\">Next review</p><h3 className=\"mt-2 break-words text-base font-semibold\">{workspace.reviewTitle}</h3><p className=\"mt-1 text-xs text-[#62665d]\">{workspace.reviewTime}</p></div><span aria-hidden=\"true\" className=\"grid size-11 shrink-0 place-items-center rounded-2xl bg-[#eee9df] text-lg\">↗</span>\n        </article>\n        <article className=\"flex min-w-0 items-center gap-4 rounded-[22px] bg-[#e5e2dc] p-5 md:col-span-4\"><span aria-hidden=\"true\" className=\"grid size-10 shrink-0 place-items-center rounded-full bg-[#d1e6d3] text-sm font-semibold text-[#2b5035]\">{workspace.noteInitials.slice(0,3)}</span><div className=\"min-w-0\"><p className=\"text-xs text-[#555951]\">Latest note</p><p className=\"mt-1 break-words text-sm font-semibold\">{workspace.note}</p></div></article>\n        <article className=\"flex min-w-0 flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[#dedbd3] bg-[#faf9f6] p-5 md:col-span-8\"><div className=\"min-w-0\"><p className=\"text-xs text-[#62665d]\">Up next</p><p className=\"mt-1 break-words text-sm font-semibold\">{workspace.nextTask}</p></div><span className=\"whitespace-nowrap rounded-full bg-[#ecebe6] px-3 py-1.5 text-xs text-[#53564e]\">{Math.max(0,Math.floor(workspace.taskCount))} tasks</span></article>\n      </div>\n    </section>\n  );\n}\n\nexport default BentoWorkspace;\n",
    "api": "export interface WorkspaceData {\n  project: string;\n  headline: string;\n  progress: number;\n  history: number[];\n  focusTime: string;\n  focusChange: string;\n  reviewTitle: string;\n  reviewTime: string;\n  noteInitials: string;\n  note: string;\n  nextTask: string;\n  taskCount: number;\n}\n\nexport interface BentoWorkspaceProps {\n  title?: string;\n  data?: Partial<WorkspaceData>;\n  action?: ReactNode;\n  className?: string;\n}\n\nexport function BentoWorkspace({ title = \"Monday, in focus\", data, action, className = \"\" }: BentoWorkspaceProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "glass-prompt",
    "type": "registry:ui",
    "title": "Glass Prompt",
    "description": "Acrylic prompt composer with mode switching, keyboard submit, and ready feedback.",
    "files": [
      {
        "path": "registry/ui/glass-prompt.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport { GlassPrompt } from \"@/components/ui/glass-prompt\";\n\nexport default function Example() {\n  return (<GlassPrompt/>);\n}\n",
    "source": "\"use client\";\n\nimport { useId, useState } from \"react\";\n\nexport interface GlassPromptProps {\n  onSubmit?: (prompt: string, mode: \"Ask\" | \"Build\") => void;\n  className?: string;\n}\n\nexport function GlassPrompt({ onSubmit, className = \"\" }: GlassPromptProps) {\n  const inputId = useId();\n  const [prompt, setPrompt] = useState(\"\");\n  const [status, setStatus] = useState(\"A quiet space for a clear thought.\");\n  const [mode, setMode] = useState<\"Ask\" | \"Build\">(\"Ask\");\n\n  function submit() {\n    if (!prompt.trim()) {\n      setStatus(\"Add a prompt before sending.\");\n      return;\n    }\n    onSubmit?.(prompt.trim(), mode);\n    setStatus(onSubmit ? \"Prompt submitted.\" : \"Prompt ready · connect your model to continue.\");\n  }\n\n  return (\n    <section aria-label=\"Glass prompt composer\" className={`relative mx-auto max-w-2xl overflow-hidden rounded-[28px] border border-white/60 bg-[#eef1ed] p-3 text-[#19211e] shadow-[0_28px_80px_-48px_#344e40] sm:p-4 ${className}`}>\n      <div aria-hidden=\"true\" className=\"pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-[radial-gradient(circle,#c6ed9a_0%,#c6ed9a55_24%,transparent_70%)] blur-2xl\" />\n      <div className=\"relative rounded-[21px] border border-white/80 bg-white/65 p-4 backdrop-blur-xl sm:p-5\">\n        <header className=\"flex flex-wrap items-center justify-between gap-3\"><div><p className=\"text-xs font-semibold text-[#65756a]\">STUDIO / NEW THREAD</p><h2 className=\"mt-1 text-lg font-semibold tracking-tight\">What are we making?</h2></div><div role=\"group\" aria-label=\"Prompt mode\" className=\"flex rounded-full border border-[#dbe2db] bg-white/70 p-1\">{([\"Ask\",\"Build\"] as const).map(item=><button key={item} type=\"button\" aria-pressed={mode===item} onClick={()=>setMode(item)} className={`rounded-full px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#70905f] ${mode===item?\"bg-[#1d2924] text-white\":\"text-[#58665d] hover:bg-[#edf1ec]\"}`}>{item}</button>)}</div></header>\n        <label htmlFor={inputId} className=\"sr-only\">Prompt</label>\n        <textarea id={inputId} value={prompt} onChange={event=>setPrompt(event.target.value)} onKeyDown={event=>{if((event.metaKey||event.ctrlKey)&&event.key===\"Enter\"){event.preventDefault();submit()}}} placeholder=\"Describe the outcome, not the tool…\" className=\"mt-5 min-h-28 w-full resize-y bg-transparent text-sm leading-6 text-[#1b2520] outline-none placeholder:text-[#8b958d] focus-visible:ring-2 focus-visible:ring-[#8db777]/50\" />\n        <footer className=\"mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#dfe4de] pt-3\"><p role=\"status\" aria-live=\"polite\" className=\"text-xs text-[#56675b]\">{status}</p><button type=\"button\" onClick={submit} className=\"rounded-full bg-[#c9f27b] px-4 py-2 text-xs font-semibold text-[#24301d] transition hover:bg-[#d7fb96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#627d44] focus-visible:ring-offset-2\">Send prompt <span aria-hidden=\"true\">↗</span></button></footer>\n      </div>\n    </section>\n  );\n}\n\nexport default GlassPrompt;\n",
    "api": "export interface GlassPromptProps {\n  onSubmit?: (prompt: string, mode: \"Ask\" | \"Build\") => void;\n  className?: string;\n}\n\nexport function GlassPrompt({ onSubmit, className = \"\" }: GlassPromptProps)",
    "note": "Connect onSubmit to your own prompt workflow; no request is made by default.",
    "dependencies": []
  },
  {
    "name": "terminal-workbench",
    "type": "registry:ui",
    "title": "Terminal Workbench",
    "description": "Developer workbench with file tabs, syntax-like preview, and copy action.",
    "files": [
      {
        "path": "registry/ui/terminal-workbench.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport { TerminalWorkbench } from \"@/components/ui/terminal-workbench\";\n\nexport default function Example() {\n  return (<TerminalWorkbench/>);\n}\n",
    "source": "\"use client\";\n\nimport { useId, useRef, useState } from \"react\";\n\nexport interface WorkbenchFile { name: string; language: string; lines: string[]; }\n\nconst demoFiles: WorkbenchFile[] = [\n  { name: \"brief.md\", language: \"Markdown\", lines: [\"# Northstar release\", \"\", \"Ship a quieter, clearer workspace.\", \"\", \"- Keep the navigation close\", \"- Let the work lead the layout\", \"- Make state changes legible\"] },\n  { name: \"tokens.css\", language: \"CSS\", lines: [\":root {\", \"  --canvas: #f3f4ef;\", \"  --ink: #1b2420;\", \"  --signal: #c9f27b;\", \"  --line: #d8ded8;\", \"}\"] },\n  { name: \"notes.txt\", language: \"Plain text\", lines: [\"Direction: calm utility.\", \"One vivid signal, then restraint.\", \"No gradients as decoration.\", \"Motion follows the action.\"] },\n];\n\nexport interface TerminalWorkbenchProps {\n  files?: WorkbenchFile[];\n  title?: string;\n  onSelect?: (file: WorkbenchFile) => void;\n  className?: string;\n}\n\nexport function TerminalWorkbench({ files = demoFiles, title = \"WORKSPACE / NOTES\", onSelect, className = \"\" }: TerminalWorkbenchProps) {\n  const id = useId();\n  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);\n  const [activeIndex, setActive] = useState(0);\n  const active = Math.min(activeIndex, Math.max(0, files.length - 1));\n  const [copyStatus, setCopyStatus] = useState(\"\");\n  const file = files[active];\n\n  function select(index: number) {\n    setActive(index);\n    setCopyStatus(\"\");\n    if (files[index]) onSelect?.(files[index]);\n  }\n\n  async function copy() {\n    if (!file) return;\n    try {\n      await navigator.clipboard.writeText(file.lines.join(\"\\n\"));\n      setCopyStatus(\"Copied\");\n    } catch {\n      setCopyStatus(\"Copy failed. Select the text and copy it manually.\");\n    }\n  }\n\n  return (\n    <section aria-label=\"Code workbench\" className={`mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#282c2b] bg-[#151918] text-[#e3e9e5] shadow-2xl ${className}`}>\n      <header className=\"flex items-center justify-between border-b border-white/10 px-4 py-3\"><div className=\"flex items-center gap-2\"><span aria-hidden=\"true\" className=\"size-2 rounded-full bg-[#c9f27b]\" /><p className=\"text-xs font-medium text-[#d2d9d4]\">{title}</p></div><button type=\"button\" onClick={copy} disabled={!file} className=\"rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#c8d1cb] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9f27b]\">{copyStatus === \"Copied\" ? \"Copied\" : \"Copy file\"}</button></header>\n      <div role=\"tablist\" aria-label=\"Workbench files\" className=\"flex gap-1 overflow-x-auto border-b border-white/10 px-2 pt-2\">{files.map((item,index)=><button key={item.name} type=\"button\" role=\"tab\" id={`${id}-tab-${index}`} aria-controls={`${id}-panel`} ref={node => { tabRefs.current[index] = node; }} onKeyDown={event => { let next = index; if (event.key === \"ArrowRight\") next = (index + 1) % files.length; else if (event.key === \"ArrowLeft\") next = (index + files.length - 1) % files.length; else if (event.key === \"Home\") next = 0; else if (event.key === \"End\") next = files.length - 1; else return; event.preventDefault(); select(next); tabRefs.current[next]?.focus(); }} aria-selected={active===index} tabIndex={active===index?0:-1} onClick={()=>select(index)} className={`shrink-0 whitespace-nowrap rounded-t-md px-3 py-2 font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c9f27b] ${active===index?\"bg-[#242a27] text-white\":\"text-[#8c9890] hover:text-white\"}`}>{item.name}</button>)}</div>\n      {file ? <div role=\"tabpanel\" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} tabIndex={0} className=\"min-h-56 overflow-auto bg-[#111513] p-4 font-mono text-xs leading-6\"><p className=\"mb-3 text-[10px] text-[#87938b]\">{file.language} <span aria-hidden=\"true\">·</span> UTF-8</p><pre className=\"m-0 whitespace-pre-wrap break-all text-[#dce5de]\"><code>{file.lines.map((line,index)=><span key={index} className=\"block\"><span aria-hidden=\"true\" className=\"mr-4 select-none text-[#91a297]\">{String(index+1).padStart(2,\"0\")}</span>{line||\" \"}</span>)}</code></pre></div> : <p className=\"p-6 text-sm text-[#93a097]\">No files to preview.</p>}\n      <footer role=\"status\" aria-live=\"polite\" className=\"border-t border-white/10 px-4 py-2 text-[11px] text-[#93a097]\">{copyStatus || (file ? `Preview · ${file.name}` : \"No files\")}</footer>\n    </section>\n  );\n}\n\nexport default TerminalWorkbench;\n",
    "api": "export interface WorkbenchFile { name: string; language: string; lines: string[]; }\n\nexport interface TerminalWorkbenchProps {\n  files?: WorkbenchFile[];\n  title?: string;\n  onSelect?: (file: WorkbenchFile) => void;\n  className?: string;\n}\n\nexport function TerminalWorkbench({ files = demoFiles, title = \"WORKSPACE / NOTES\", onSelect, className = \"\" }: TerminalWorkbenchProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "change-review",
    "type": "registry:ui",
    "title": "Change Review Panel",
    "description": "Review an inline code diff and accept, reject or undo a proposed change.",
    "files": [
      {
        "path": "registry/ui/change-review.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport { ChangeReview } from \"@/components/ui/change-review\";\n\nexport default function Example() {\n  return (<ChangeReview/>);\n}\n",
    "source": "\"use client\";\n\nimport { useState } from \"react\";\n\nexport type ReviewDecision = \"pending\" | \"accepted\" | \"rejected\";\n\nexport interface ChangeReviewProps {\n  file?: string;\n  before?: string[];\n  after?: string[];\n  onDecision?: (decision: ReviewDecision) => void;\n  className?: string;\n}\n\nexport function ChangeReview({\n  file = \"theme.css\",\n  before = [\"--surface: #fafafa;\", \"--radius: 8px;\"],\n  after = [\"--surface: #f5f3ef;\", \"--radius: 16px;\"],\n  onDecision,\n  className = \"\",\n}: ChangeReviewProps) {\n  const [decision, setDecision] = useState<ReviewDecision>(\"pending\");\n\n  function decide(next: ReviewDecision) {\n    setDecision(next);\n    onDecision?.(next);\n  }\n\n  return (\n    <section aria-label=\"Change review\" className={`mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#d9d9d4] bg-[#fcfcfa] text-[#22251f] shadow-sm ${className}`}>\n      <header className=\"flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5\">\n        <div><p className=\"text-xs text-[#64685f]\">Proposed change</p><h2 className=\"mt-1 font-mono text-base font-semibold\">{file}</h2></div>\n        <div className=\"flex gap-2 font-mono text-xs\"><span className=\"text-[#9b3939]\">−{before.length}</span><span className=\"text-[#28633c]\">+{after.length}</span></div>\n      </header>\n      <div className=\"border-y border-[#d9d9d4] font-mono text-xs leading-6\">\n        {before.map((line, i) => <div key={i} className=\"flex gap-3 bg-[#fcebea] px-4 py-1 text-[#8e2828]\"><span aria-hidden=\"true\">−</span><code className=\"min-w-0 whitespace-pre-wrap break-all\">{line}</code></div>)}\n        {after.map((line, i) => <div key={i} className=\"flex gap-3 bg-[#e7f3e7] px-4 py-1 text-[#245b34]\"><span aria-hidden=\"true\">+</span><code className=\"min-w-0 whitespace-pre-wrap break-all\">{line}</code></div>)}\n      </div>\n      <footer className=\"flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5\">\n        <span role=\"status\" className=\"text-xs text-[#64685f]\">{decision === \"pending\" ? \"Awaiting your review\" : decision === \"accepted\" ? \"Change accepted\" : \"Change rejected\"}</span>\n        {decision === \"pending\" ? <div className=\"flex gap-2\"><button type=\"button\" onClick={() => decide(\"rejected\")} className=\"rounded-lg border border-[#d9d9d4] px-3 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2\">Reject</button><button type=\"button\" onClick={() => decide(\"accepted\")} className=\"rounded-lg bg-[#252e27] px-3 py-2 text-xs font-semibold text-white focus-visible:outline focus-visible:outline-2\">Accept change</button></div> : <button type=\"button\" onClick={() => decide(\"pending\")} className=\"rounded-lg border border-[#d9d9d4] px-3 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2\">Undo decision</button>}\n      </footer>\n    </section>\n  );\n}\n\nexport default ChangeReview;\n",
    "api": "export type ReviewDecision = \"pending\" | \"accepted\" | \"rejected\";\n\nexport interface ChangeReviewProps {\n  file?: string;\n  before?: string[];\n  after?: string[];\n  onDecision?: (decision: ReviewDecision) => void;\n  className?: string;\n}\n\nexport function ChangeReview(",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "focus-timeline",
    "type": "registry:ui",
    "title": "Focus Progress Timeline",
    "description": "Scrub through project phases with a responsive waveform and keyboard-friendly controls.",
    "files": [
      {
        "path": "registry/ui/focus-timeline.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport { FocusTimeline } from \"@/components/ui/focus-timeline\";\n\nexport default function Example() {\n  return (<FocusTimeline/>);\n}\n",
    "source": "\"use client\";\n\nimport { useState } from \"react\";\n\nconst phases = [\n  { title: \"Discover\", start: 0, end: 18, description: \"Collect context and set the direction.\" },\n  { title: \"Build\", start: 18, end: 56, description: \"Turn the idea into a working prototype.\" },\n  { title: \"Refine\", start: 56, end: 82, description: \"Review details and resolve friction.\" },\n  { title: \"Deliver\", start: 82, end: 100, description: \"Prepare the work for release.\" },\n];\n\nexport interface FocusTimelineProps {\n  initialValue?: number;\n  onChange?: (value: number) => void;\n  className?: string;\n}\n\nexport function FocusTimeline({ initialValue = 38, onChange, className = \"\" }: FocusTimelineProps) {\n  const [value, setValue] = useState(Math.max(0, Math.min(100, initialValue)));\n  const phase = phases.find(p => value < p.end) ?? phases[3];\n  function update(next: number) {\n    setValue(next);\n    onChange?.(next);\n  }\n\n  return (\n    <section aria-label=\"Focus timeline\" className={`mx-auto max-w-2xl rounded-[24px] bg-[#171927] p-5 text-[#f4f1ff] shadow-lg sm:p-6 ${className}`}>\n      <header className=\"flex items-start justify-between gap-3\">\n        <div><p className=\"text-xs text-[#b2aaca]\">Project progress</p><h2 className=\"mt-1 text-2xl font-medium tracking-tight\">{phase.title}</h2></div>\n        <strong className=\"font-mono text-4xl font-medium tracking-tighter text-[#e2caff]\">{value}<span className=\"text-base\">%</span></strong>\n      </header>\n      <p aria-live=\"polite\" className=\"mt-2 text-xs text-[#b2aaca]\">{phase.description}</p>\n      <div aria-hidden=\"true\" className=\"mt-6 flex h-14 items-end justify-between gap-[3px]\">\n        {Array.from({length: 48}, (_, i) => <span key={i} style={{ height: (24 + Math.round(65 * Math.abs(Math.sin(i * .41) * Math.cos(i * .17)))) + \"%\" }} className={`min-w-0 flex-1 rounded-full ${i / 47 * 100 <= value ? \"bg-[#e2caff]\" : \"bg-[#39374d]\"}`} />)}\n      </div>\n      <input aria-label=\"Project progress\" aria-valuetext={value + \"% · \" + phase.title} type=\"range\" min={0} max={100} value={value} onChange={e => update(Number(e.target.value))} className=\"mt-3 w-full cursor-pointer accent-[#e2caff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e2caff]\" />\n      <div className=\"mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4\">\n        {phases.map(item => <button key={item.title} type=\"button\" aria-pressed={phase === item} onClick={() => update(item.start)} className={`rounded-lg border px-3 py-2 text-left text-xs transition focus-visible:outline focus-visible:outline-2 ${phase === item ? \"border-[#e2caff] bg-[#353044] text-[#f4f1ff]\" : \"border-[#39374d] text-[#b2aaca] hover:border-[#a38bbf]\"}`}>{item.title}</button>)}\n      </div>\n    </section>\n  );\n}\n\nexport default FocusTimeline;\n",
    "api": "export interface FocusTimelineProps {\n  initialValue?: number;\n  onChange?: (value: number) => void;\n  className?: string;\n}\n\nexport function FocusTimeline({ initialValue = 38, onChange, className = \"\" }: FocusTimelineProps)",
    "note": "Import the component and use the documented props. Source includes exported types and default values.",
    "dependencies": []
  },
  {
    "name": "data-grid",
    "type": "registry:ui",
    "title": "Data Grid",
    "description": "Searchable, sortable, paginated data grid with row selection and typed callbacks.",
    "files": [
      {
        "path": "registry/ui/data-grid.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { DataGrid } from \"@/components/ui/data-grid\";\n\nexport default function Example() {\n  return (<DataGrid title=\"Transactions\" columns={[{key:\"name\",label:\"Client\"},{key:\"amount\",label:\"Amount\"},{key:\"status\",label:\"Status\"}]} rows={[{id:\"A01\",name:\"Acme Studio\",amount:420,status:\"Paid\"},{id:\"A02\",name:\"Northstar\",amount:180,status:\"Pending\"},{id:\"A03\",name:\"Monograph\",amount:950,status:\"Paid\"},{id:\"A04\",name:\"Forma\",amount:230,status:\"Draft\"}]} pageSize={2}/>);\n}\n",
    "source": "\"use client\";\nimport { useMemo, useState, type ReactNode } from \"react\";\n\nexport interface GridRow { id: string; [key: string]: string | number; }\nexport interface GridColumn { key: string; label: string; render?: (value: string | number | undefined, row: GridRow) => ReactNode; }\nexport interface DataGridProps {\n  rows: GridRow[];\n  columns: GridColumn[];\n  title?: string;\n  pageSize?: number;\n  onSelectionChange?: (ids: string[]) => void;\n  className?: string;\n}\nexport function DataGrid({ rows, columns, title = \"Records\", pageSize = 5, onSelectionChange, className = \"\" }: DataGridProps) {\n  const [query,setQuery]=useState(\"\");\n  const [sort,setSort]=useState<{key:string; asc:boolean} | null>(null);\n  const [page,setPage]=useState(0);\n  const [selected,setSelected]=useState<string[]>([]);\n  const size=Math.max(1, Math.floor(pageSize)||5);\n  const result=useMemo(()=>{\n    const filtered=rows.filter(row=>columns.some(c=>String(row[c.key]??\"\").toLowerCase().includes(query.toLowerCase().trim())));\n    return sort ? [...filtered].sort((a,b)=>{\n      const x=a[sort.key],y=b[sort.key];\n      return (typeof x===\"number\"&&typeof y===\"number\"?x-y:String(x??\"\").localeCompare(String(y??\"\"),undefined,{numeric:true}))*(sort.asc?1:-1);\n    }):filtered;\n  },[rows,columns,query,sort]);\n  const count=Math.max(1,Math.ceil(result.length/size)), current=Math.min(page,count-1);\n  const visible=result.slice(current*size,(current+1)*size);\n  const selection=selected.filter(id=>rows.some(row=>row.id===id));\n  function select(id:string){const next=selection.includes(id)?selection.filter(x=>x!==id):[...selection,id];setSelected(next);onSelectionChange?.(next);}\n  return <section aria-label=\"Data grid\" className={`w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm ${className}`}>\n    <div className=\"flex flex-wrap items-center justify-between gap-3 p-4\">\n      <div><h3 className=\"font-semibold\">{title}</h3><p className=\"text-xs text-slate-500\" role=\"status\">{result.length} results · {selection.length} selected</p></div>\n      <input aria-label=\"Search rows\" value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}} placeholder=\"Search records…\" className=\"min-w-0 max-w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500\"/>\n    </div>\n    <div className=\"overflow-x-auto\"><table className=\"w-full min-w-[360px] border-collapse text-left text-sm\"><thead className=\"border-y border-slate-200 bg-slate-50 text-xs text-slate-600\"><tr><th scope=\"col\" className=\"p-3\">Select</th>{columns.map(c=><th scope=\"col\" key={c.key} aria-sort={sort?.key===c.key?(sort.asc?\"ascending\":\"descending\"):\"none\"} className=\"p-3\"><button type=\"button\" className=\"inline-flex items-center gap-1 font-semibold\" onClick={()=>{setSort({key:c.key,asc:sort?.key===c.key?!sort.asc:true});setPage(0)}}>{c.label}<span aria-hidden=\"true\">{sort?.key===c.key?(sort.asc?\"↑\":\"↓\"):\"↕\"}</span></button></th>)}</tr></thead><tbody>{visible.map(row=><tr key={row.id} className=\"border-b border-slate-100 hover:bg-slate-50\"><td className=\"p-3\"><input type=\"checkbox\" aria-label={\"Select \"+row.id} checked={selection.includes(row.id)} onChange={()=>select(row.id)}/></td>{columns.map(c=><td key={c.key} className=\"p-3 whitespace-nowrap\">{c.render?c.render(row[c.key],row):row[c.key]}</td>)}</tr>)}{!visible.length&&<tr><td colSpan={columns.length+1} className=\"p-8 text-center text-slate-500\">No matching records.</td></tr>}</tbody></table></div>\n    <footer className=\"flex items-center justify-between gap-3 p-3 text-xs text-slate-500\"><span>Page {current+1} of {count}</span><div className=\"flex gap-2\"><button type=\"button\" disabled={current===0} onClick={()=>setPage(current-1)} className=\"rounded-md border border-slate-200 px-3 py-2 disabled:opacity-40\">Previous</button><button type=\"button\" disabled={current>=count-1} onClick={()=>setPage(current+1)} className=\"rounded-md border border-slate-200 px-3 py-2 disabled:opacity-40\">Next</button></div></footer>\n  </section>;\n}\nexport default DataGrid;\n",
    "api": "export interface GridRow { id: string; [key: string]: string | number; }\n\nexport interface GridColumn { key: string; label: string; render?: (value: string | number | undefined, row: GridRow) => ReactNode; }\n\nexport interface DataGridProps {\n  rows: GridRow[];\n  columns: GridColumn[];\n  title?: string;\n  pageSize?: number;\n  onSelectionChange?: (ids: string[]) => void;\n  className?: string;\n}\n\nexport function DataGrid({ rows, columns, title = \"Records\", pageSize = 5, onSelectionChange, className = \"\" }: DataGridProps)",
    "note": "Pass stable row IDs and column definitions; sorting, search and selection operate on the supplied rows.",
    "dependencies": []
  },
  {
    "name": "multi-select",
    "type": "registry:ui",
    "title": "Multi Select",
    "description": "Searchable multi-select with removable chips, native checkboxes and controlled value.",
    "files": [
      {
        "path": "registry/ui/multi-select.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { MultiSelect } from \"@/components/ui/multi-select\";\n\nexport default function Example() {\n  return (<MultiSelect label=\"Team roles\" options={[{value:\"design\",label:\"Design\"},{value:\"eng\",label:\"Engineering\"},{value:\"product\",label:\"Product\"},{value:\"ops\",label:\"Operations\"}]} defaultValue={[\"design\"]}/>);\n}\n",
    "source": "\"use client\";\nimport { useState } from \"react\";\nexport interface MultiSelectOption { value: string; label: string; disabled?: boolean; }\nexport interface MultiSelectProps {\n  label: string;\n  options: MultiSelectOption[];\n  value?: string[];\n  defaultValue?: string[];\n  onValueChange?: (value: string[]) => void;\n  className?: string;\n}\nexport function MultiSelect({label,options,value,defaultValue=[],onValueChange,className=\"\"}:MultiSelectProps){\n  const [internal,setInternal]=useState(defaultValue),[query,setQuery]=useState(\"\");\n  const selected=value??internal;\n  function toggle(id:string){const option=options.find(o=>o.value===id);if(!option||option.disabled)return;const next=selected.includes(id)?selected.filter(x=>x!==id):[...selected,id];if(value===undefined)setInternal(next);onValueChange?.(next);}\n  const visible=options.filter(x=>x.label.toLowerCase().includes(query.toLowerCase()));\n  return <fieldset className={`w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm ${className}`}><legend className=\"px-2 text-sm font-semibold\">{label}</legend>\n    <div className=\"flex flex-wrap gap-2 pb-3\">{options.filter(o=>selected.includes(o.value)).map(o=><button type=\"button\" key={o.value} disabled={o.disabled} aria-label={\"Remove \"+o.label} onClick={()=>toggle(o.value)} className=\"rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-800 disabled:opacity-60\">{o.label} <span aria-hidden=\"true\">×</span></button>)}{!selected.length&&<span className=\"text-xs text-slate-500\">No selection</span>}</div>\n    <input aria-label={\"Search \"+label} value={query} onChange={e=>setQuery(e.target.value)} placeholder=\"Filter options…\" className=\"w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500\"/>\n    <div className=\"mt-2 max-h-52 overflow-auto space-y-1\">{visible.map(o=><label key={o.value} className=\"flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-slate-50\"><input type=\"checkbox\" checked={selected.includes(o.value)} disabled={o.disabled} onChange={()=>toggle(o.value)}/>{o.label}</label>)}{!visible.length&&<p className=\"p-3 text-sm text-slate-500\">No matching options</p>}</div><p role=\"status\" className=\"mt-3 border-t border-slate-100 pt-2 text-xs text-slate-500\">{selected.length} selected</p>\n  </fieldset>;\n}\nexport default MultiSelect;\n",
    "api": "export interface MultiSelectOption { value: string; label: string; disabled?: boolean; }\n\nexport interface MultiSelectProps {\n  label: string;\n  options: MultiSelectOption[];\n  value?: string[];\n  defaultValue?: string[];\n  onValueChange?: (value: string[]) => void;\n  className?: string;\n}\n\nexport function MultiSelect({label,options,value,defaultValue=[],onValueChange,className=\"\"}:MultiSelectProps)",
    "note": "Use value and onValueChange for controlled forms; disabled options cannot be removed or selected.",
    "dependencies": []
  },
  {
    "name": "file-dropzone",
    "type": "registry:ui",
    "title": "File Dropzone",
    "description": "Drag-and-drop file selection, size and type validation, removable file list and callback.",
    "files": [
      {
        "path": "registry/ui/file-dropzone.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { FileDropzone } from \"@/components/ui/file-dropzone\";\n\nexport default function Example() {\n  return (<FileDropzone accept=\".pdf,.txt,image/*\" maxBytes={5242880}/>);\n}\n",
    "source": "\"use client\";\nimport { useRef, useState } from \"react\";\nexport interface FileDropzoneProps {\n  accept?: string;\n  maxBytes?: number;\n  multiple?: boolean;\n  onFilesChange?: (files: File[]) => void;\n  className?: string;\n}\nexport function FileDropzone({accept=\"\",maxBytes=10*1024*1024,multiple=true,onFilesChange,className=\"\"}:FileDropzoneProps){\n  const input=useRef<HTMLInputElement>(null);\n  const [files,setFiles]=useState<File[]>([]),[error,setError]=useState(\"\"),[drag,setDrag]=useState(false);\n  const patterns=accept.split(\",\").map(x=>x.trim().toLowerCase()).filter(Boolean);\n  function update(list:File[]){setFiles(list);onFilesChange?.(list);}\n  function receive(incoming:File[]){const valid:File[]=[];const rejected:string[]=[];\n    for(const f of incoming){const type=f.type.toLowerCase();if(f.size>maxBytes||patterns.length&&!patterns.some(p=>p.startsWith(\".\")?f.name.toLowerCase().endsWith(p):p.endsWith(\"/*\")?type.startsWith(p.slice(0,-1)):type===p)){rejected.push(f.name);continue;}valid.push(f);}\n    if(valid.length){const next=multiple?[...files,...valid]:valid.slice(0,1);update(next.filter((f,i)=>next.findIndex(x=>x.name===f.name&&x.size===f.size&&x.lastModified===f.lastModified)===i));}\n    setError(rejected.length?\"Rejected: \"+rejected.join(\", \"):\"\");\n  }\n  return <section aria-label=\"File dropzone\" className={`w-full max-w-lg rounded-2xl bg-white p-4 text-slate-900 shadow-sm border border-slate-200 ${className}`}>\n    <div onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);receive(Array.from(e.dataTransfer.files))}} className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors ${drag?\"border-indigo-500 bg-indigo-50\":\"border-slate-300 bg-slate-50\"}`}>\n      <div aria-hidden=\"true\" className=\"mx-auto grid size-11 place-items-center rounded-xl bg-indigo-100 text-2xl text-indigo-700\">↑</div><h3 className=\"mt-3 font-semibold\">Drop files here</h3><p className=\"mt-1 text-xs text-slate-500\">Up to {Math.round(maxBytes/1024/1024*10)/10} MB per file</p><input ref={input} type=\"file\" aria-label=\"Choose files\" className=\"sr-only\" tabIndex={-1} accept={accept} multiple={multiple} onChange={e=>{receive(Array.from(e.target.files??[]));e.target.value=\"\"}}/><button type=\"button\" onClick={()=>input.current?.click()} className=\"mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white\">Browse files</button>\n    </div>\n    {error&&<p role=\"alert\" className=\"mt-2 break-all text-sm text-red-700\">{error}</p>}\n    <ul className=\"mt-3 space-y-2\">{files.map((file,i)=><li key={file.name+file.size+file.lastModified} className=\"flex items-center gap-2 rounded-lg border border-slate-200 p-3\"><div className=\"min-w-0 flex-1\"><p className=\"truncate text-sm font-medium\">{file.name}</p><p className=\"text-xs text-slate-500\">{Math.ceil(file.size/1024)} KB</p></div><button type=\"button\" aria-label={\"Remove \"+file.name} className=\"rounded p-2 text-slate-600 hover:bg-slate-100\" onClick={()=>update(files.filter((_,index)=>index!==i))}>×</button></li>)}</ul><p role=\"status\" className=\"mt-2 text-xs text-slate-500\">{files.length} files selected · local only</p>\n  </section>;\n}\nexport default FileDropzone;\n",
    "api": "export interface FileDropzoneProps {\n  accept?: string;\n  maxBytes?: number;\n  multiple?: boolean;\n  onFilesChange?: (files: File[]) => void;\n  className?: string;\n}\n\nexport function FileDropzone({accept=\"\",maxBytes=10*1024*1024,multiple=true,onFilesChange,className=\"\"}:FileDropzoneProps)",
    "note": "The callback returns actual File objects; upload them with your own service. The browser does not upload them by default.",
    "dependencies": []
  },
  {
    "name": "notification-center",
    "type": "registry:ui",
    "title": "Notification Center",
    "description": "Inbox with unread filtering, mark-as-read, dismiss and controlled notifications.",
    "files": [
      {
        "path": "registry/ui/notification-center.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Feedback",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { NotificationCenter, type NotificationItem } from \"@/components/ui/notification-center\";\n\nexport default function Example() {\n  const [notifications,setNotifications] = useState<NotificationItem[]>([{id:\"1\",title:\"Deployment ready\",detail:\"Your production build passed all checks.\",time:\"2m ago\",read:false,tone:\"success\"},{id:\"2\",title:\"Design review\",detail:\"The team left new feedback.\",time:\"18m ago\",read:false,tone:\"update\"},{id:\"3\",title:\"Storage limit\",detail:\"Review your workspace quota.\",time:\"Yesterday\",read:true,tone:\"warning\"}]);\n  return (<NotificationCenter items={notifications} onChange={setNotifications}/>);\n}\n",
    "source": "\"use client\";\nimport { useState } from \"react\";\nexport interface NotificationItem { id: string; title: string; detail: string; time: string; read: boolean; tone?: \"update\"|\"success\"|\"warning\"; }\nexport interface NotificationCenterProps { items: NotificationItem[]; onChange?: (items: NotificationItem[]) => void; className?: string; }\nexport function NotificationCenter({items,onChange,className=\"\"}:NotificationCenterProps){\n const [only,setOnly]=useState(false);\n const unread=items.filter(x=>!x.read).length;\n const visible=only?items.filter(x=>!x.read):items;\n return <section aria-label=\"Notification center\" className={`w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm ${className}`}>\n  <header className=\"flex items-center justify-between gap-2 border-b border-slate-100 p-4\"><div><h3 className=\"font-semibold\">Inbox <span className=\"ml-1 rounded-full bg-indigo-100 px-2 py-1 text-xs text-indigo-800\">{unread}</span></h3><p className=\"text-xs text-slate-500\">Stay up to date</p></div><button type=\"button\" onClick={()=>onChange?.(items.map(x=>({...x,read:true})))} disabled={!unread||!onChange} className=\"text-xs font-semibold text-indigo-700 disabled:opacity-40\">Mark all read</button></header>\n  <div className=\"flex gap-2 p-3\"><button type=\"button\" aria-pressed={!only} onClick={()=>setOnly(false)} className={`rounded-lg px-3 py-1.5 text-xs font-medium ${!only?\"bg-slate-900 text-white\":\"bg-slate-100\"}`}>All</button><button type=\"button\" aria-pressed={only} onClick={()=>setOnly(true)} className={`rounded-lg px-3 py-1.5 text-xs font-medium ${only?\"bg-slate-900 text-white\":\"bg-slate-100\"}`}>Unread</button></div>\n  <ul>{visible.map(item=><li key={item.id} className=\"flex gap-3 border-t border-slate-100 p-4\"><span aria-hidden=\"true\" className={`grid size-9 shrink-0 place-items-center rounded-xl ${item.tone===\"success\"?\"bg-emerald-100 text-emerald-700\":item.tone===\"warning\"?\"bg-amber-100 text-amber-800\":\"bg-indigo-100 text-indigo-700\"}`}>{item.tone===\"success\"?\"✓\":item.tone===\"warning\"?\"!\":\"↗\"}</span><div className=\"min-w-0 flex-1\"><p className=\"text-sm font-semibold\">{item.title}{!item.read&&<span className=\"ml-2 inline-block size-2 rounded-full bg-indigo-500\"/>}</p><p className=\"break-words text-xs leading-5 text-slate-600\">{item.detail}</p><div className=\"mt-1 flex flex-wrap gap-2 text-xs text-slate-500\">{item.time}{!item.read&&onChange&&<button type=\"button\" className=\"text-indigo-700\" onClick={()=>onChange(items.map(x=>x.id===item.id?{...x,read:true}:x))}>Mark read</button>}</div></div>{onChange&&<button type=\"button\" aria-label={\"Dismiss \"+item.title} onClick={()=>onChange(items.filter(x=>x.id!==item.id))} className=\"self-start rounded px-2 text-slate-500 hover:bg-slate-100\">×</button>}</li>)}</ul>\n  {!visible.length&&<p role=\"status\" className=\"p-8 text-center text-sm text-slate-500\">You're all caught up.</p>}\n </section>;\n}\nexport default NotificationCenter;\n",
    "api": "export interface NotificationItem { id: string; title: string; detail: string; time: string; read: boolean; tone?: \"update\"|\"success\"|\"warning\"; }\n\nexport interface NotificationCenterProps { items: NotificationItem[]; onChange?: (items: NotificationItem[]) => void; className?: string; }\n\nexport function NotificationCenter({items,onChange,className=\"\"}:NotificationCenterProps)",
    "note": "Supply notification data and update it in onChange; read and dismiss actions never mutate the supplied array.",
    "dependencies": []
  },
  {
    "name": "stepper",
    "type": "registry:ui",
    "title": "Workflow Stepper",
    "description": "Accessible controlled step navigation with completion state and responsive milestone layout.",
    "files": [
      {
        "path": "registry/ui/stepper.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Stepper } from \"@/components/ui/stepper\";\n\nexport default function Example() {\n  const [wizardStep,setWizardStep] = useState(0);\n  return (<Stepper steps={[{id:\"a\",label:\"Workspace\",detail:\"Choose your project\"},{id:\"b\",label:\"Invite team\",detail:\"Set access permissions\"},{id:\"c\",label:\"Launch\",detail:\"Review and publish\"}]} step={wizardStep} onStepChange={setWizardStep}/>);\n}\n",
    "source": "\"use client\";\nexport interface StepperItem { id: string; label: string; detail?: string; }\nexport interface StepperProps { steps: StepperItem[]; step: number; onStepChange: (step: number) => void; className?: string; }\nexport function Stepper({steps,step,onStepChange,className=\"\"}:StepperProps){\n const current=Math.max(0,Math.min(steps.length-1,step));\n return <section aria-label=\"Workflow stepper\" className={`w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm ${className}`}>\n <div className=\"flex items-center justify-between gap-3\"><h3 className=\"font-semibold\">Setup progress</h3><span className=\"text-xs text-slate-600\">{steps.length?current+1:0} / {steps.length}</span></div>\n <div className=\"my-4 h-1.5 rounded-full bg-slate-100\"><div className=\"h-full rounded-full bg-indigo-600 transition-all motion-reduce:transition-none\" style={{width:steps.length?100*(current+1)/steps.length+\"%\":\"0%\"}}/></div>\n <ol className=\"space-y-3\">{steps.map((item,i)=><li key={item.id}><button type=\"button\" aria-current={i===current?\"step\":undefined} onClick={()=>onStepChange(i)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left ${i===current?\"border-indigo-300 bg-indigo-50\":\"border-transparent hover:bg-slate-50\"}`}><span aria-hidden=\"true\" className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-semibold ${i<=current?\"bg-indigo-600 text-white\":\"bg-slate-100 text-slate-600\"}`}>{i<current?\"✓\":i+1}</span><span><span className=\"block text-sm font-semibold\">{item.label}</span>{item.detail&&<span className=\"block text-xs text-slate-600\">{item.detail}</span>}</span></button></li>)}</ol>\n <div className=\"mt-5 flex justify-between gap-3\"><button type=\"button\" disabled={current===0||!steps.length} onClick={()=>onStepChange(current-1)} className=\"rounded-lg border border-slate-300 px-4 py-2 text-sm disabled:opacity-40\">Back</button><button type=\"button\" disabled={current>=steps.length-1} onClick={()=>onStepChange(current+1)} className=\"rounded-lg bg-slate-900 px-4 py-2 text-sm text-white disabled:opacity-40\">Continue</button></div>\n </section>;\n}\nexport default Stepper;\n",
    "api": "export interface StepperItem { id: string; label: string; detail?: string; }\n\nexport interface StepperProps { steps: StepperItem[]; step: number; onStepChange: (step: number) => void; className?: string; }\n\nexport function Stepper({steps,step,onStepChange,className=\"\"}:StepperProps)",
    "note": "Controlled current step. Applications can validate before accepting onStepChange.",
    "dependencies": []
  },
  {
    "name": "date-range",
    "type": "registry:ui",
    "title": "Date Range",
    "description": "Native accessible date range controls with min/max constraints and clear action.",
    "files": [
      {
        "path": "registry/ui/date-range.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { DateRange } from \"@/components/ui/date-range\";\n\nexport default function Example() {\n  const [range,setRange] = useState({start:\"2026-12-01\",end:\"2026-12-25\"});\n  return (<DateRange value={range} onChange={setRange}/>);\n}\n",
    "source": "\"use client\";\nimport { useId } from \"react\";\nexport interface DateRangeValue { start: string; end: string; }\nexport interface DateRangeProps { value: DateRangeValue; onChange: (value: DateRangeValue) => void; min?: string; max?: string; className?: string; }\nexport function DateRange({value,onChange,min,max,className=\"\"}:DateRangeProps){\n const id=useId();\n return <section aria-label=\"Date range\" className={`w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm ${className}`}>\n <div className=\"flex items-center justify-between\"><h3 className=\"font-semibold\">Reporting period</h3><button type=\"button\" onClick={()=>onChange({start:\"\",end:\"\"})} className=\"text-xs font-medium text-indigo-700\">Clear</button></div>\n <div className=\"mt-4 grid gap-3 sm:grid-cols-2\"><div className=\"min-w-0\"><label htmlFor={id+\"-start\"} className=\"mb-1 block text-xs font-semibold text-slate-600\">Start date</label><input id={id+\"-start\"} type=\"date\" min={min} max={value.end||max} value={value.start} onChange={e=>onChange({start:e.target.value,end:value.end&&e.target.value>value.end?\"\":value.end})} className=\"w-full min-w-0 rounded-lg border border-slate-300 p-2 text-sm\"/></div><div className=\"min-w-0\"><label htmlFor={id+\"-end\"} className=\"mb-1 block text-xs font-semibold text-slate-600\">End date</label><input id={id+\"-end\"} type=\"date\" min={value.start||min} max={max} value={value.end} onChange={e=>onChange({end:e.target.value,start:value.start&&e.target.value<value.start?\"\":value.start})} className=\"w-full min-w-0 rounded-lg border border-slate-300 p-2 text-sm\"/></div></div>\n <p role=\"status\" className=\"mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600\">{value.start&&value.end?value.start+\" — \"+value.end:\"Select a start and end date\"}</p>\n </section>;\n}\nexport default DateRange;\n",
    "api": "export interface DateRangeValue { start: string; end: string; }\n\nexport interface DateRangeProps { value: DateRangeValue; onChange: (value: DateRangeValue) => void; min?: string; max?: string; className?: string; }\n\nexport function DateRange({value,onChange,min,max,className=\"\"}:DateRangeProps)",
    "note": "Use ISO date strings and controlled value; native browser calendars support locale-specific input.",
    "dependencies": []
  },
  {
    "name": "activity-heatmap",
    "type": "registry:ui",
    "title": "Activity Heatmap",
    "description": "Interactive activity visualization with labeled date cells, keyboard selection and accessible values.",
    "files": [
      {
        "path": "registry/ui/activity-heatmap.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport { ActivityHeatmap } from \"@/components/ui/activity-heatmap\";\n\nexport default function Example() {\n  return (<ActivityHeatmap days={Array.from({length:28},(_,i)=>({date:\"2026-12-\"+String(i+1).padStart(2,\"0\"),count:(i*7+i%3)%12}))}/>);\n}\n",
    "source": "\"use client\";\nimport { useState } from \"react\";\nexport interface ActivityDay { date: string; count: number; }\nexport interface ActivityHeatmapProps { days: ActivityDay[]; onSelect?: (day:ActivityDay)=>void; className?: string; }\nexport function ActivityHeatmap({days,onSelect,className=\"\"}:ActivityHeatmapProps){\n const [chosen,setChosen]=useState<string|null>(null);\n const max=Math.max(1,...days.map(d=>Math.max(0,d.count)));\n const selected=days.find(d=>d.date===chosen);\n const colors=[\"bg-slate-100\",\"bg-emerald-100\",\"bg-emerald-300\",\"bg-emerald-500\",\"bg-emerald-800\"];\n return <section aria-label=\"Activity heatmap\" className={`w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm ${className}`}>\n <div className=\"flex flex-wrap items-center justify-between gap-3\"><div><h3 className=\"font-semibold\">Activity</h3><p className=\"text-xs text-slate-500\">{days.length} days of activity</p></div><span className=\"rounded-lg bg-emerald-50 px-3 py-2 font-semibold text-emerald-800\">{days.reduce((s,d)=>s+Math.max(0,d.count),0)} events</span></div>\n <div className=\"mt-5 grid grid-flow-row grid-cols-7 gap-1.5 sm:gap-2\">{days.map(d=>{const level=d.count>0?Math.min(4,Math.ceil(d.count/max*4)):0;return <button type=\"button\" key={d.date} title={d.date+\": \"+d.count+\" events\"} aria-label={d.date+\": \"+d.count+\" events\"} aria-pressed={chosen===d.date} onClick={()=>{setChosen(d.date);onSelect?.(d)}} className={`aspect-square rounded-md transition-transform hover:scale-110 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${colors[level]} ${chosen===d.date?\"ring-2 ring-indigo-600 ring-offset-2\":\"\"}`}/>})}</div>\n <div className=\"mt-4 flex items-center justify-between gap-2 text-xs text-slate-500\"><span>Less</span><div className=\"flex gap-1\">{colors.map(c=><span key={c} className={`size-4 rounded-sm ${c}`}/>)}</div><span>More</span></div>\n <p role=\"status\" className=\"mt-3 text-sm font-medium\">{selected?selected.date+\" · \"+selected.count+\" events\":\"Select a day for details\"}</p>\n </section>;\n}\nexport default ActivityHeatmap;\n",
    "api": "export interface ActivityDay { date: string; count: number; }\n\nexport interface ActivityHeatmapProps { days: ActivityDay[]; onSelect?: (day:ActivityDay)=>void; className?: string; }\n\nexport function ActivityHeatmap({days,onSelect,className=\"\"}:ActivityHeatmapProps)",
    "note": "Supply one record per date in chronological order. Selection provides the original day data.",
    "dependencies": []
  },
  {
    "name": "split-pane",
    "type": "registry:ui",
    "title": "Resizable Split Pane",
    "description": "Responsive split pane with keyboard and touch adjustable divider, accessible size control and content slots.",
    "files": [
      {
        "path": "registry/ui/split-pane.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { SplitPane } from \"@/components/ui/split-pane\";\n\nexport default function Example() {\n  return (<SplitPane left={<div className=\"space-y-3 text-sm\"><b>Project files</b><p>Overview.md</p><p>Components.tsx</p><p>Theme.css</p></div>} right={<div className=\"text-sm\"><b>Preview</b><p className=\"mt-3 text-slate-300\">Resize the panels with the slider.</p></div>}/>);\n}\n",
    "source": "\"use client\";\nimport { useState, type ReactNode } from \"react\";\nexport interface SplitPaneProps { left: ReactNode; right: ReactNode; initialSize?: number; onSizeChange?: (size:number)=>void; className?: string; }\nexport function SplitPane({left,right,initialSize=50,onSizeChange,className=\"\"}:SplitPaneProps){\n const [size,setSize]=useState(Math.max(20,Math.min(80,initialSize)));\n return <section aria-label=\"Resizable split pane\" className={`w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm ${className}`}>\n <div className=\"mb-3 flex flex-wrap items-center justify-between gap-2\"><h3 className=\"font-semibold\">Workspace layout</h3><button type=\"button\" className=\"rounded-lg border border-slate-200 px-3 py-1.5 text-xs\" onClick={()=>{setSize(50);onSizeChange?.(50)}}>Reset</button></div>\n <label className=\"flex items-center gap-3 text-xs text-slate-600\"><span>Pane width</span><input type=\"range\" aria-label=\"Pane width\" min={20} max={80} value={size} onChange={e=>{const n=Number(e.target.value);setSize(n);onSizeChange?.(n)}} className=\"min-w-0 flex-1 accent-indigo-600\"/><span>{size}%</span></label>\n <div className=\"mt-4 flex min-h-40 flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 sm:flex-row\"><div style={{flexGrow:size,flexBasis:0}} className=\"min-w-0 overflow-auto rounded-lg bg-white p-3\">{left}</div><div aria-hidden=\"true\" className=\"h-0.5 shrink-0 rounded bg-slate-200 sm:h-auto sm:w-1\"/><div style={{flexGrow:100-size,flexBasis:0}} className=\"min-w-0 overflow-auto rounded-lg bg-slate-900 p-3 text-white\">{right}</div></div>\n </section>;\n}\nexport default SplitPane;\n",
    "api": "export interface SplitPaneProps { left: ReactNode; right: ReactNode; initialSize?: number; onSizeChange?: (size:number)=>void; className?: string; }\n\nexport function SplitPane({left,right,initialSize=50,onSizeChange,className=\"\"}:SplitPaneProps)",
    "note": "The controlled size callback reports percentages. On narrow screens panels stack vertically.",
    "dependencies": []
  },
  {
    "name": "model-switchboard",
    "type": "registry:ui",
    "title": "Model Switchboard",
    "description": "A model selection control with capability metrics, accessible selection and configurable model data.",
    "files": [
      {
        "path": "registry/ui/model-switchboard.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport { ModelSwitchboard } from \"@/components/ui/model-switchboard\";\n\nexport default function Example() {\n  return (<ModelSwitchboard models={[{id:\"nova\",name:\"Nova\",detail:\"Balanced reasoning\",quality:86,speed:82,price:\"Standard\",tone:\"lime\"},{id:\"atlas\",name:\"Atlas\",detail:\"Deep analysis\",quality:98,speed:54,price:\"Premium\",tone:\"violet\"},{id:\"pulse\",name:\"Pulse\",detail:\"Fast responses\",quality:70,speed:98,price:\"Economy\",tone:\"blue\"}]}/>);\n}\n",
    "source": "\"use client\";\nimport { useState } from \"react\";\nexport interface ModelOption { id: string; name: string; detail: string; quality: number; speed: number; price: string; tone?: \"violet\" | \"lime\" | \"blue\"; }\nexport interface ModelSwitchboardProps { models: ModelOption[]; value?: string; defaultValue?: string; onValueChange?: (id:string)=>void; className?: string; }\nconst clamp=(v:number)=>Math.max(0,Math.min(100,v));\nconst tones={violet:\"bg-violet-300 text-violet-950\",lime:\"bg-lime-300 text-lime-950\",blue:\"bg-sky-300 text-sky-950\"};\nexport function ModelSwitchboard({models,value,defaultValue,onValueChange,className=\"\"}:ModelSwitchboardProps){\n const [inner,setInner]=useState(defaultValue??models[0]?.id??\"\");\n const model=models.find(m=>m.id===(value??inner))??models[0];\n function pick(id:string){if(value===undefined)setInner(id);onValueChange?.(id);}\n return <section aria-label=\"Model switchboard\" className={`w-full max-w-xl overflow-hidden rounded-[26px] border border-[#414344] bg-[#171a1b] p-4 text-[#f1f4ef] shadow-[0_24px_72px_#0005] sm:p-6 ${className}`}>\n  <header className=\"flex flex-wrap items-center justify-between gap-3\"><div className=\"flex items-center gap-3\"><div aria-hidden=\"true\" className=\"grid size-10 place-items-center rounded-[13px] border border-[#48514a] bg-[#282e29] text-lime-300\"><span className=\"text-xl\">✳</span></div><div><h3 className=\"text-sm font-semibold tracking-tight\">Model routing</h3><p className=\"text-xs text-[#b6c1b7]\">Select an inference profile</p></div></div><span className=\"flex items-center gap-2 rounded-full border border-[#3e5141] bg-[#27362b] px-3 py-1 text-xs font-medium text-lime-200\"><i className=\"size-1.5 rounded-full bg-lime-300\"/>Ready</span></header>\n  <div className=\"mt-5 space-y-2\" role=\"group\" aria-label=\"Available models\">{models.map(m=><button type=\"button\" key={m.id} aria-pressed={m.id===model?.id} onClick={()=>pick(m.id)} className={`group flex w-full items-center gap-3 rounded-[14px] border p-3 text-left transition-colors motion-reduce:transition-none ${m.id===model?.id?\"border-lime-300/70 bg-[#252e25]\":\"border-[#373e3b] bg-[#1e2421] hover:border-[#919f94]\"}`}><span aria-hidden=\"true\" className={`grid size-10 shrink-0 place-items-center rounded-xl text-lg font-semibold ${tones[m.tone??\"violet\"]}`}>{m.name.slice(0,1)}</span><span className=\"min-w-0 flex-1\"><b className=\"block truncate text-sm font-semibold\">{m.name}</b><span className=\"block text-xs text-[#c2cbc2]\">{m.detail}</span></span><span className=\"shrink-0 text-xs font-medium text-[#d4ddd3]\">{m.price}</span><span aria-hidden=\"true\" className={`grid size-5 shrink-0 place-items-center rounded-full border ${m.id===model?.id?\"border-lime-300 bg-lime-300 text-[#172018]\":\"border-[#809084] text-transparent\"}`}>✓</span></button>)}</div>\n  {model&&<div className=\"mt-4 rounded-[16px] border border-[#414b42] bg-[#121815] p-4\"><div className=\"flex items-center justify-between\"><span className=\"text-xs font-semibold text-[#e6eee5]\">Selected profile</span><span role=\"status\" className=\"text-xs font-medium text-lime-200\">{model.name}</span></div><div className=\"mt-4 grid grid-cols-2 gap-4\">{[[\"Quality\",model.quality],[\"Speed\",model.speed]].map(([label,number])=><div key={label}><div className=\"mb-2 flex items-center justify-between gap-2 text-xs text-[#c1ccc1]\"><span>{label}</span><strong className=\"text-[#eff5ed]\">{clamp(Number(number))}%</strong></div><div className=\"h-1.5 rounded-full bg-[#424a44]\"><div role=\"meter\" aria-label={String(label)} aria-valuemin={0} aria-valuemax={100} aria-valuenow={clamp(Number(number))} className=\"h-full rounded-full bg-lime-300 transition-all motion-reduce:transition-none\" style={{width:clamp(Number(number))+\"%\"}}/></div></div>)}</div></div>}\n  {!models.length&&<p className=\"p-4 text-sm text-[#d0dbd0]\">No models available.</p>}\n </section>;\n}\nexport default ModelSwitchboard;\n",
    "api": "export interface ModelOption { id: string; name: string; detail: string; quality: number; speed: number; price: string; tone?: \"violet\" | \"lime\" | \"blue\"; }\n\nexport interface ModelSwitchboardProps { models: ModelOption[]; value?: string; defaultValue?: string; onValueChange?: (id:string)=>void; className?: string; }\n\nexport function ModelSwitchboard({models,value,defaultValue,onValueChange,className=\"\"}:ModelSwitchboardProps)",
    "note": "Supply model metadata and use value/onValueChange to connect the selected profile to an actual inference provider.",
    "dependencies": []
  },
  {
    "name": "signal-explorer",
    "type": "registry:ui",
    "title": "Signal Explorer",
    "description": "Interactive two-series analytics with period filtering, focusable samples and selected-value details.",
    "files": [
      {
        "path": "registry/ui/signal-explorer.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { SignalExplorer } from \"@/components/ui/signal-explorer\";\n\nexport default function Example() {\n  return (<SignalExplorer periods={[{id:\"today\",label:\"24h\",points:[{label:\"01:00\",primary:46,secondary:39},{label:\"05:00\",primary:58,secondary:46},{label:\"09:00\",primary:91,secondary:79},{label:\"13:00\",primary:74,secondary:66},{label:\"17:00\",primary:108,secondary:96},{label:\"21:00\",primary:87,secondary:82}]},{id:\"week\",label:\"7d\",points:[{label:\"Mon\",primary:120,secondary:95},{label:\"Tue\",primary:155,secondary:128},{label:\"Wed\",primary:98,secondary:82},{label:\"Thu\",primary:160,secondary:145},{label:\"Fri\",primary:190,secondary:175}]}]}/>);\n}\n",
    "source": "\"use client\";\nimport { useState } from \"react\";\nexport interface SignalPoint { label:string; primary:number; secondary:number; }\nexport interface SignalPeriod { id:string; label:string; points:SignalPoint[]; }\nexport interface SignalExplorerProps { title?:string; periods:SignalPeriod[]; onSelect?: (point:SignalPoint,period:string)=>void; className?:string; }\nfunction safe(v:number){return Number.isFinite(v)?Math.max(0,v):0;}\nexport function SignalExplorer({title=\"Signal activity\",periods,onSelect,className=\"\"}:SignalExplorerProps){\n const [active,setActive]=useState(periods[0]?.id??\"\");\n const [selected,setSelected]=useState(0);\n const period=periods.find(p=>p.id===active)??periods[0];\n const points=period?.points??[], chosen=points[Math.min(selected,Math.max(0,points.length-1))];\n const max=Math.max(1,...points.flatMap(p=>[safe(p.primary),safe(p.secondary)]));\n return <section aria-label=\"Signal explorer\" className={`w-full max-w-2xl overflow-hidden rounded-[26px] border border-[#353b43] bg-[#12161d] p-5 text-[#f3f5f8] shadow-[0_24px_72px_#080d1855] sm:p-6 ${className}`}>\n <header className=\"flex flex-wrap items-start justify-between gap-4\"><div><p className=\"text-xs font-medium text-[#a7b6c8]\">Observability</p><h3 className=\"mt-1 text-xl font-semibold tracking-tight\">{title}</h3></div><div role=\"group\" aria-label=\"Time period\" className=\"flex flex-wrap gap-1 rounded-xl border border-[#39414e] bg-[#1e242d] p-1\">{periods.map(p=><button type=\"button\" key={p.id} aria-pressed={p.id===period?.id} onClick={()=>{setActive(p.id);setSelected(0)}} className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${p.id===period?.id?\"bg-[#d8e9ff] text-[#172235]\":\"text-[#b8c8d8] hover:bg-[#303b4b]\"}`}>{p.label}</button>)}</div></header>\n <div className=\"mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-[#39414e] bg-[#181f28] p-4\"><div><p className=\"flex items-center gap-2 text-xs text-[#b9c7d8]\"><i className=\"size-2 rounded-sm bg-[#8cbcff]\"/>Requests</p><strong className=\"mt-1 block text-2xl font-semibold tabular-nums tracking-tight\">{chosen?safe(chosen.primary):\"—\"}</strong></div><div><p className=\"flex items-center gap-2 text-xs text-[#b9c7d8]\"><i className=\"size-2 rounded-sm bg-[#b9e99b]\"/>Completed</p><strong className=\"mt-1 block text-2xl font-semibold tabular-nums tracking-tight\">{chosen?safe(chosen.secondary):\"—\"}</strong></div></div>\n <div className=\"mt-6 grid grid-cols-[30px_minmax(0,1fr)] gap-2\"><div aria-hidden=\"true\" className=\"flex h-32 flex-col justify-between text-[10px] text-[#b8c8d8]\"><span>{Math.round(max)}</span><span>{Math.round(max/2)}</span><span>0</span></div><div className=\"min-w-0\"><div className=\"relative flex h-32 items-end gap-1 rounded-t-lg border-b border-[#687687] bg-[repeating-linear-gradient(to_top,transparent_0px,transparent_41px,#303946_42px)]\">{points.map((p,i)=><button key={p.label+\"-\"+i} type=\"button\" aria-label={p.label+\": \"+p.primary+\" requests, \"+p.secondary+\" completed\"} aria-pressed={chosen===p} onClick={()=>{setSelected(i);onSelect?.(p,period?.id??\"\")}} className={`relative flex h-full min-w-0 flex-1 items-end justify-center gap-0.5 rounded-t-md px-0.5 outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#d8e9ff] ${chosen===p?\"bg-[#35465d]\":\"hover:bg-[#253343]\"}`}><span aria-hidden=\"true\" className=\"w-[40%] rounded-t-sm bg-[#8cbcff] transition-all motion-reduce:transition-none\" style={{height:(safe(p.primary)/max*100)+\"%\"}}/><span aria-hidden=\"true\" className=\"w-[40%] rounded-t-sm bg-[#b9e99b] transition-all motion-reduce:transition-none\" style={{height:(safe(p.secondary)/max*100)+\"%\"}}/></button>)}</div><div className=\"mt-2 flex justify-between gap-2 text-[10px] text-[#b8c8d8]\"><span>{points[0]?.label}</span><span>{points[points.length-1]?.label}</span></div></div></div>\n <footer className=\"mt-4 flex justify-between gap-3 border-t border-[#374351] pt-3 text-xs text-[#b9c7d8]\"><span>Selected sample</span><span role=\"status\" className=\"font-semibold text-[#f1f5f9]\">{chosen?.label??\"No data\"}</span></footer>\n </section>;\n}\nexport default SignalExplorer;\n",
    "api": "export interface SignalPoint { label:string; primary:number; secondary:number; }\n\nexport interface SignalPeriod { id:string; label:string; points:SignalPoint[]; }\n\nexport interface SignalExplorerProps { title?:string; periods:SignalPeriod[]; onSelect?: (point:SignalPoint,period:string)=>void; className?:string; }\n\nexport function SignalExplorer({title=\"Signal activity\",periods,onSelect,className=\"\"}:SignalExplorerProps)",
    "note": "Supply numeric series by period. Each bar pair is keyboard-accessible and emits the selected original sample.",
    "dependencies": []
  },
  {
    "name": "agent-flow",
    "type": "registry:ui",
    "title": "Agent Flow",
    "description": "Interactive multi-stage agent orchestration graph with individual node status and selected task inspector.",
    "files": [
      {
        "path": "registry/ui/agent-flow.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport { AgentFlow } from \"@/components/ui/agent-flow\";\n\nexport default function Example() {\n  return (<AgentFlow stages={[{id:\"input\",label:\"Input\",nodes:[{id:\"brief\",label:\"Read brief\",detail:\"12 sources indexed and normalized.\",status:\"done\"}]},{id:\"process\",label:\"Parallel agents\",nodes:[{id:\"research\",label:\"Research\",detail:\"Comparing the source evidence.\",status:\"active\"},{id:\"design\",label:\"Design\",detail:\"Generating candidate layouts.\",status:\"done\"}]},{id:\"output\",label:\"Output\",nodes:[{id:\"review\",label:\"Review\",detail:\"Awaiting the parallel agents.\",status:\"queued\"}]}]}/>);\n}\n",
    "source": "\"use client\";\nimport { useState } from \"react\";\nexport interface AgentNode { id:string; label:string; detail:string; status:\"done\"|\"active\"|\"queued\"|\"error\"; }\nexport interface AgentStage { id:string; label:string; nodes:AgentNode[]; }\nexport interface AgentFlowProps { stages:AgentStage[]; selectedId?:string; onSelect?: (node:AgentNode)=>void; className?:string; }\nconst statusStyle={done:\"bg-[#c7f7b0] text-[#1b401c]\",active:\"bg-[#dce5ff] text-[#243d81]\",queued:\"bg-[#47515d] text-[#f0f4f8]\",error:\"bg-[#fecaca] text-[#7f1d1d]\"};\nconst statusName={done:\"Completed\",active:\"Running\",queued:\"Queued\",error:\"Failed\"};\nexport function AgentFlow({stages,selectedId,onSelect,className=\"\"}:AgentFlowProps){\n const nodes=stages.flatMap(s=>s.nodes);\n const [selection,setSelection]=useState(nodes.find(n=>n.status===\"active\")?.id??nodes[0]?.id??\"\");\n const node=nodes.find(n=>n.id===(selectedId??selection))??nodes[0];\n return <section aria-label=\"Agent flow\" className={`w-full max-w-3xl overflow-hidden rounded-[26px] border border-[#383c42] bg-[#181b21] p-4 text-[#f4f5f6] shadow-[0_20px_60px_#0b0c1555] sm:p-6 ${className}`}>\n <header className=\"flex flex-wrap items-center justify-between gap-3\"><div className=\"flex items-center gap-3\"><span aria-hidden=\"true\" className=\"grid size-10 place-items-center rounded-xl border border-[#696a80] bg-[#333348] text-lg text-[#d5d0ff]\">⌘</span><div><h3 className=\"font-semibold tracking-tight\">Agent orchestration</h3><p className=\"text-xs text-[#c4c9d4]\">{nodes.length} tasks · {nodes.filter(n=>n.status===\"done\").length} complete</p></div></div><span className=\"rounded-full border border-[#56536b] bg-[#2e2b3b] px-3 py-1 text-xs text-[#ded8ff]\">Execution map</span></header>\n <div className=\"mt-5 overflow-hidden rounded-2xl border border-[#3b424b] bg-[#10141a] bg-[radial-gradient(#3a4352_1px,transparent_1px)] bg-[size:15px_15px] p-3 sm:p-5\">\n <ol className=\"grid items-center gap-2\" style={{gridTemplateColumns:\"repeat(auto-fit,minmax(min(100%,145px),1fr))\"}}>{stages.map((stage,i)=><li key={stage.id} className=\"flex min-w-0 items-center gap-2\"><div className=\"min-w-0 flex-1 space-y-2\"><p className=\"text-center text-[11px] font-medium text-[#bfc9d8]\">{stage.label}</p>{stage.nodes.map(n=><button type=\"button\" key={n.id} aria-pressed={node?.id===n.id} onClick={()=>{setSelection(n.id);onSelect?.(n)}} className={`flex w-full items-center gap-2 rounded-xl border p-2.5 text-left transition-colors motion-reduce:transition-none ${node?.id===n.id?\"border-[#b6b1ff] bg-[#30314a]\":\"border-[#4a5564] bg-[#242a33] hover:border-[#999dc0]\"}`}><span aria-hidden=\"true\" className={`size-2.5 shrink-0 rounded-full ${statusStyle[n.status].split(\" \")[0]}`}/><span className=\"min-w-0 flex-1\"><b className=\"block break-words text-xs font-semibold\">{n.label}</b><span className=\"text-[10px] text-[#c0cbd8]\">{statusName[n.status]}</span></span></button>)}</div>{i<stages.length-1&&<span aria-hidden=\"true\" className=\"self-center text-sm text-[#b0aaff]\">→</span>}</li>)}</ol>\n </div>\n {node?<div className=\"mt-4 rounded-xl border border-[#434853] bg-[#242932] p-4\"><div className=\"flex flex-wrap items-center justify-between gap-2\"><strong className=\"text-sm\">{node.label}</strong><span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${statusStyle[node.status]}`}>{statusName[node.status]}</span></div><p role=\"status\" className=\"mt-2 text-xs leading-5 text-[#d0d8e4]\">{node.detail}</p></div>:<p className=\"mt-4 text-sm text-[#d0d8e4]\">No tasks.</p>}\n </section>;\n}\nexport default AgentFlow;\n",
    "api": "export interface AgentNode { id:string; label:string; detail:string; status:\"done\"|\"active\"|\"queued\"|\"error\"; }\n\nexport interface AgentStage { id:string; label:string; nodes:AgentNode[]; }\n\nexport interface AgentFlowProps { stages:AgentStage[]; selectedId?:string; onSelect?: (node:AgentNode)=>void; className?:string; }\n\nexport function AgentFlow({stages,selectedId,onSelect,className=\"\"}:AgentFlowProps)",
    "note": "Supply stages and node statuses from your own workflow. selectedId/onSelect integrates the inspector into external state.",
    "dependencies": []
  },
  {
    "name": "context-deck",
    "type": "registry:ui",
    "title": "Context Deck",
    "description": "Interactive source deck with selectable documents, readable preview and per-source inclusion controls.",
    "files": [
      {
        "path": "registry/ui/context-deck.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "AI & motion",
    "usage": "\"use client\";\nimport { ContextDeck } from \"@/components/ui/context-deck\";\n\nexport default function Example() {\n  return (<ContextDeck sources={[{id:\"brief\",title:\"Product brief\",kind:\"Document\",detail:\"8 pages · updated today\",excerpt:\"We are designing a collaborative workspace that makes complex product decisions easier to understand.\"},{id:\"research\",title:\"Research notes\",kind:\"Notes\",detail:\"14 observations · yesterday\",excerpt:\"Participants need clearer feedback, stronger context, and less time switching between tools.\"},{id:\"data\",title:\"Usage metrics\",kind:\"Dataset\",detail:\"2,408 rows · last week\",excerpt:\"Most active sessions involve navigation, document review, and saving reusable components.\"}]}/>);\n}\n",
    "source": "\"use client\";\nimport { useState } from \"react\";\nexport interface ContextSource { id:string; title:string; kind:string; detail:string; excerpt:string; }\nexport interface ContextDeckProps { sources:ContextSource[]; included?:string[]; onIncludedChange?: (ids:string[])=>void; onSelect?: (source:ContextSource)=>void; className?:string; }\nexport function ContextDeck({sources,included,onIncludedChange,onSelect,className=\"\"}:ContextDeckProps){\n const [chosen,setChosen]=useState(sources[0]?.id??\"\");\n const [local,setLocal]=useState(sources.map(s=>s.id));\n const source=sources.find(s=>s.id===chosen)??sources[0], ids=included??local;\n function toggle(id:string){const next=ids.includes(id)?ids.filter(x=>x!==id):[...ids,id];if(included===undefined)setLocal(next);onIncludedChange?.(next);}\n return <section aria-label=\"Context deck\" className={`w-full max-w-xl overflow-hidden rounded-[26px] border border-[#cbd2c8] bg-[#edf0e9] p-4 text-[#233028] shadow-[0_22px_65px_#263c2424] sm:p-6 ${className}`}>\n <header className=\"flex flex-wrap items-center justify-between gap-2\"><div className=\"flex items-center gap-3\"><span aria-hidden=\"true\" className=\"grid size-10 place-items-center rounded-xl border border-[#a6b6a3] bg-[#dce6d7] text-xl text-[#334d36]\">▤</span><div><h3 className=\"font-semibold tracking-tight\">Context workspace</h3><p role=\"status\" className=\"text-xs text-[#4b6550]\">{sources.filter(s=>ids.includes(s.id)).length} sources included</p></div></div><span className=\"rounded-full border border-[#a6b6a3] bg-white px-3 py-1 text-xs font-semibold text-[#37543d]\">Source library</span></header>\n <div className=\"mt-5 rounded-2xl border border-[#b9c6b5] bg-[#e2e8dd] p-2\"><div className=\"grid gap-2\">{sources.map((s,i)=><div key={s.id} className={`relative flex items-center gap-2 rounded-xl border p-2.5 ${source?.id===s.id?\"border-[#526e51] bg-white shadow-sm\":\"border-[#c1ccbc] bg-[#f5f7f2]\"}`}><span aria-hidden=\"true\" className={`grid size-9 shrink-0 place-items-center rounded-lg font-semibold ${i%3===0?\"bg-[#d4e8cf] text-[#315132]\":i%3===1?\"bg-[#e2dcff] text-[#453883]\":\"bg-[#f4dfc2] text-[#744c1c]\"}`}>{s.kind.slice(0,1)}</span><button type=\"button\" aria-pressed={source?.id===s.id} onClick={()=>{setChosen(s.id);onSelect?.(s)}} className=\"min-w-0 flex-1 text-left\"><span className=\"block truncate text-sm font-semibold\">{s.title}</span><span className=\"block truncate text-xs text-[#485b49]\">{s.detail}</span></button><input type=\"checkbox\" aria-label={\"Include \"+s.title} checked={ids.includes(s.id)} onChange={()=>toggle(s.id)} className=\"size-4 shrink-0 accent-[#365e3e]\"/></div>)}</div></div>\n {source?<article className=\"relative mt-4 overflow-hidden rounded-2xl border border-[#d1d8ce] bg-[#fff] p-4\"><div aria-hidden=\"true\" className=\"absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-[#e4edde] to-transparent\"/><div className=\"relative flex items-center justify-between gap-2\"><h4 className=\"min-w-0 truncate text-sm font-semibold\">{source.title}</h4><span className=\"rounded bg-[#eef3ec] px-2 py-1 text-[11px] font-semibold text-[#466044]\">{source.kind}</span></div><p className=\"relative mt-3 text-sm leading-6 text-[#405244]\">{source.excerpt}</p></article>:<p className=\"mt-4 text-sm text-[#405244]\">No sources.</p>}\n </section>;\n}\nexport default ContextDeck;\n",
    "api": "export interface ContextSource { id:string; title:string; kind:string; detail:string; excerpt:string; }\n\nexport interface ContextDeckProps { sources:ContextSource[]; included?:string[]; onIncludedChange?: (ids:string[])=>void; onSelect?: (source:ContextSource)=>void; className?:string; }\n\nexport function ContextDeck({sources,included,onIncludedChange,onSelect,className=\"\"}:ContextDeckProps)",
    "note": "Use included/onIncludedChange for controlled selection and onSelect to connect to a source viewer.",
    "dependencies": []
  },
  {
    "name": "dropdown-menu",
    "type": "registry:ui",
    "title": "Dropdown Menu",
    "description": "Action menu with keyboard navigation, disabled items, outside dismissal and selection callbacks.",
    "files": [
      {
        "path": "registry/ui/dropdown-menu.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { DropdownMenu } from \"@/components/ui/dropdown-menu\";\n\nexport default function Example() {\n  const [action,setAction] = useState(\"\");\n  return (<div className=\"w-full max-w-xs space-y-4\"><DropdownMenu label=\"Project actions\" items={[{id:\"edit\",label:\"Edit name\",shortcut:\"E\"},{id:\"duplicate\",label:\"Duplicate\"},{id:\"archive\",label:\"Archive\",danger:true}]} onSelect={setAction}/><p role=\"status\" className=\"text-sm text-slate-600\">{action||\"Choose an action\"}</p></div>);\n}\n",
    "source": "\"use client\";\nimport { useState, useRef, useEffect, useId } from \"react\";\nexport interface MenuItem { id: string; label: string; shortcut?: string; disabled?: boolean; danger?: boolean }\nexport interface DropdownMenuProps { label: string; items: MenuItem[]; onSelect?: (id: string) => void }\nexport function DropdownMenu({label, items, onSelect}: DropdownMenuProps) {\n  const [open,setOpen]=useState(false);\n  const root=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null),menu=useRef<HTMLDivElement>(null);\n  const id=useId();\n  const buttons=()=>Array.from(menu.current?.querySelectorAll<HTMLButtonElement>(\"button:not(:disabled)\")??[]);\n  function close(restore=false){setOpen(false);if(restore)trigger.current?.focus()}\n  useEffect(()=>{if(!open)return;buttons()[0]?.focus();const outside=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setOpen(false)};document.addEventListener(\"pointerdown\",outside);return()=>document.removeEventListener(\"pointerdown\",outside)},[open]);\n  return <div ref={root} className=\"relative inline-block text-left\" onBlur={e=>{if(open&&!e.currentTarget.contains(e.relatedTarget as Node|null))setOpen(false)}}>\n    <button ref={trigger} type=\"button\" aria-haspopup=\"menu\" aria-expanded={open} aria-controls={open?id:undefined} onClick={()=>setOpen(v=>!v)} onKeyDown={e=>{if(e.key===\"ArrowDown\"){e.preventDefault();setOpen(true);if(open)buttons()[0]?.focus()}}} className=\"inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm focus-visible:outline-2 focus-visible:outline-indigo-600\">{label}<span aria-hidden=\"true\">⌄</span></button>\n    {open&&<div id={id} ref={menu} role=\"menu\" aria-label={label} className=\"absolute z-20 mt-1 min-w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-lg\" onKeyDown={e=>{const list=buttons(),i=list.indexOf(document.activeElement as HTMLButtonElement);if(e.key===\"Escape\"){e.preventDefault();close(true)}else if([\"ArrowDown\",\"ArrowUp\",\"Home\",\"End\"].includes(e.key)&&list.length){e.preventDefault();const next=e.key===\"Home\"?0:e.key===\"End\"?list.length-1:(i+(e.key===\"ArrowDown\"?1:-1)+list.length)%list.length;list[next]?.focus()}}}>\n      {items.map(item=><button key={item.id} type=\"button\" role=\"menuitem\" tabIndex={-1} disabled={item.disabled} onClick={()=>{close(true);onSelect?.(item.id)}} className={\"flex w-full items-center justify-between gap-4 rounded-md px-3 py-2 text-left text-sm focus:bg-indigo-50 focus:outline-none disabled:opacity-50 \"+(item.danger?\"text-red-700\":\"text-slate-800\")}>{item.label}{item.shortcut&&<kbd className=\"text-xs text-slate-500\">{item.shortcut}</kbd>}</button>)}\n    </div>}\n  </div>;\n}\n",
    "api": "export interface MenuItem { id: string; label: string; shortcut?: string; disabled?: boolean; danger?: boolean }\n\nexport interface DropdownMenuProps { label: string; items: MenuItem[]; onSelect?: (id: string) => void }\n\nexport function DropdownMenu({label, items, onSelect}: DropdownMenuProps)",
    "note": "Action menu with keyboard navigation, disabled items, outside dismissal and selection callbacks.",
    "dependencies": []
  },
  {
    "name": "popover",
    "type": "registry:ui",
    "title": "Popover",
    "description": "Non-modal contextual panel with Escape, outside dismissal and return-to-trigger focus.",
    "files": [
      {
        "path": "registry/ui/popover.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { Popover } from \"@/components/ui/popover\";\n\nexport default function Example() {\n  return (<div className=\"min-h-64 w-full max-w-xs\"><Popover label=\"Display options\" title=\"Preferences\"><label className=\"flex items-center gap-3 text-sm\"><input type=\"checkbox\" defaultChecked/> Show compact rows</label><label className=\"mt-3 flex items-center gap-3 text-sm\"><input type=\"checkbox\"/> Show archived items</label></Popover></div>);\n}\n",
    "source": "\"use client\";\nimport { useState, useRef, useEffect, useId, type ReactNode } from \"react\";\nexport interface PopoverProps { label: string; title: string; children: ReactNode }\nexport function Popover({label,title,children}:PopoverProps){\n const [open,setOpen]=useState(false), root=useRef<HTMLDivElement>(null), trigger=useRef<HTMLButtonElement>(null), panel=useRef<HTMLDivElement>(null);const id=useId();\n const close=(restore=false)=>{setOpen(false);if(restore)trigger.current?.focus()};\n useEffect(()=>{if(!open)return;panel.current?.focus();const handler=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setOpen(false)};document.addEventListener(\"pointerdown\",handler);return()=>document.removeEventListener(\"pointerdown\",handler)},[open]);\n return <div ref={root} className=\"relative w-full max-w-xs text-left\" onKeyDown={e=>{if(e.key===\"Escape\"&&open){e.stopPropagation();close(true)}}} onBlur={e=>{if(open&&!e.currentTarget.contains(e.relatedTarget as Node|null))close()}}>\n  <button ref={trigger} type=\"button\" aria-haspopup=\"dialog\" aria-expanded={open} aria-controls={open?id:undefined} onClick={()=>setOpen(v=>!v)} className=\"rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-600\">{label}</button>\n  {open&&<div ref={panel} tabIndex={-1} id={id} role=\"dialog\" aria-label={title} className=\"absolute left-0 z-20 mt-2 w-full rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-lg focus:outline-2 focus:outline-indigo-600\"><div className=\"mb-3 flex items-center justify-between gap-2\"><h3 className=\"font-semibold\">{title}</h3><button type=\"button\" aria-label=\"Close popover\" onClick={()=>close(true)} className=\"rounded px-2 py-1 text-slate-600 hover:bg-slate-100\">×</button></div>{children}</div>}\n </div>\n}\n",
    "api": "export interface PopoverProps { label: string; title: string; children: ReactNode }\n\nexport function Popover({label,title,children}:PopoverProps)",
    "note": "Non-modal contextual panel with Escape, outside dismissal and return-to-trigger focus.",
    "dependencies": []
  },
  {
    "name": "sheet",
    "type": "registry:ui",
    "title": "Sheet",
    "description": "Native modal drawer with focus restoration, Escape to close and a close control.",
    "files": [
      {
        "path": "registry/ui/sheet.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { Sheet } from \"@/components/ui/sheet\";\n\nexport default function Example() {\n  return (<Sheet label=\"Open settings\" title=\"Project settings\"><div className=\"space-y-3 text-sm\"><label className=\"block\">Project name<input className=\"mt-1 w-full rounded-md border border-slate-300 p-2\" defaultValue=\"Atlas\"/></label><label className=\"flex items-center gap-2\"><input type=\"checkbox\" defaultChecked/> Email updates</label></div></Sheet>);\n}\n",
    "source": "\"use client\";\nimport {useRef,useId,type ReactNode} from \"react\";\nexport interface SheetProps { label:string; title:string; children:ReactNode; side?:\"left\"|\"right\"; onOpenChange?:(open:boolean)=>void }\nexport function Sheet({label,title,children,side=\"right\",onOpenChange}:SheetProps){\n const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null);const id=useId();\n return <><button ref={trigger} type=\"button\" onClick={()=>{dialog.current?.showModal();onOpenChange?.(true)}} className=\"rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-indigo-600\">{label}</button>\n <dialog ref={dialog} aria-labelledby={id} onClose={()=>{onOpenChange?.(false);trigger.current?.focus()}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close()}}} className={\"fixed top-0 bottom-0 m-0 h-dvh max-h-none w-[min(23rem,92vw)] max-w-none border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl backdrop:bg-slate-950/50 \"+(side===\"left\"?\"left-0\":\"left-auto right-0\")}>\n <header className=\"mb-5 flex items-center justify-between gap-3\"><h2 id={id} className=\"text-lg font-semibold\">{title}</h2><button type=\"button\" aria-label=\"Close sheet\" onClick={()=>dialog.current?.close()} className=\"rounded-md border border-slate-200 px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600\">Close</button></header>{children}</dialog></>\n}\n",
    "api": "export interface SheetProps { label:string; title:string; children:ReactNode; side?:\"left\"|\"right\"; onOpenChange?:(open:boolean)=>void }\n\nexport function Sheet({label,title,children,side=\"right\",onOpenChange}:SheetProps)",
    "note": "Native modal drawer with focus restoration, Escape to close and a close control.",
    "dependencies": []
  },
  {
    "name": "alert-dialog",
    "type": "registry:ui",
    "title": "Alert Dialog",
    "description": "Explicit confirmation with initial cancel focus, native modal behavior and confirm callback.",
    "files": [
      {
        "path": "registry/ui/alert-dialog.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { AlertDialog } from \"@/components/ui/alert-dialog\";\n\nexport default function Example() {\n  const [removed,setRemoved] = useState(false);\n  return (<div className=\"space-y-3 text-center\"><AlertDialog triggerLabel=\"Remove draft\" title=\"Remove this draft?\" description=\"This example removes the draft from its local state.\" confirmLabel=\"Remove\" onConfirm={()=>setRemoved(true)}/><p role=\"status\" className=\"text-sm text-slate-600\">{removed?\"Draft removed\":\"Draft is available\"}</p></div>);\n}\n",
    "source": "\"use client\";\nimport {useRef,useId} from \"react\";\nexport interface AlertDialogProps { triggerLabel:string; title:string; description:string; confirmLabel?:string; cancelLabel?:string; onConfirm:()=>void }\nexport function AlertDialog({triggerLabel,title,description,confirmLabel=\"Confirm\",cancelLabel=\"Cancel\",onConfirm}:AlertDialogProps){\n const modal=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),cancel=useRef<HTMLButtonElement>(null);const id=useId();\n return <><button ref={trigger} type=\"button\" onClick={()=>{modal.current?.showModal();cancel.current?.focus()}} className=\"rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 focus-visible:outline-2 focus-visible:outline-red-600\">{triggerLabel}</button><dialog ref={modal} role=\"alertdialog\" aria-labelledby={id} aria-describedby={id+\"-description\"} onClose={()=>trigger.current?.focus()} className=\"m-auto max-w-[calc(100%-2rem)] rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-xl backdrop:bg-slate-950/50 sm:max-w-sm\"><h2 id={id} className=\"text-lg font-semibold\">{title}</h2><p id={id+\"-description\"} className=\"mt-2 text-sm text-slate-600\">{description}</p><div className=\"mt-5 flex flex-wrap justify-end gap-2\"><button ref={cancel} type=\"button\" onClick={()=>modal.current?.close()} className=\"rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-indigo-600\">{cancelLabel}</button><button type=\"button\" onClick={()=>{modal.current?.close();onConfirm()}} className=\"rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-red-600\">{confirmLabel}</button></div></dialog></>\n}\n",
    "api": "export interface AlertDialogProps { triggerLabel:string; title:string; description:string; confirmLabel?:string; cancelLabel?:string; onConfirm:()=>void }\n\nexport function AlertDialog({triggerLabel,title,description,confirmLabel=\"Confirm\",cancelLabel=\"Cancel\",onConfirm}:AlertDialogProps)",
    "note": "Explicit confirmation with initial cancel focus, native modal behavior and confirm callback.",
    "dependencies": []
  },
  {
    "name": "collapsible",
    "type": "registry:ui",
    "title": "Collapsible",
    "description": "Native details disclosure with a clear summary and optional initially expanded state.",
    "files": [
      {
        "path": "registry/ui/collapsible.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Navigation & overlays",
    "usage": "\"use client\";\nimport { Collapsible } from \"@/components/ui/collapsible\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-sm\"><Collapsible title=\"Advanced settings\"><p>Configure the refresh interval and display density.</p><label className=\"mt-3 block\"><input type=\"checkbox\"/> Compact mode</label></Collapsible></div>);\n}\n",
    "source": "import type { ReactNode } from \"react\";\nexport interface CollapsibleProps { title:string; children:ReactNode; defaultOpen?:boolean; className?:string }\nexport function Collapsible({title,children,defaultOpen=false,className=\"\"}:CollapsibleProps){\n return <details open={defaultOpen||undefined} className={\"group w-full rounded-lg border border-slate-200 bg-white text-slate-900 \"+className}><summary className=\"flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-indigo-600 [&::-webkit-details-marker]:hidden\">{title}<span aria-hidden=\"true\" className=\"transition-transform group-open:rotate-180 motion-reduce:transition-none\">⌄</span></summary><div className=\"border-t border-slate-200 px-4 py-3 text-sm text-slate-700\">{children}</div></details>\n}\n",
    "api": "export interface CollapsibleProps { title:string; children:ReactNode; defaultOpen?:boolean; className?:string }\n\nexport function Collapsible({title,children,defaultOpen=false,className=\"\"}:CollapsibleProps)",
    "note": "Native details disclosure with a clear summary and optional initially expanded state.",
    "dependencies": []
  },
  {
    "name": "toggle-group",
    "type": "registry:ui",
    "title": "Toggle Group",
    "description": "Single- or multiple-selection toggle buttons with aria-pressed state and controlled value.",
    "files": [
      {
        "path": "registry/ui/toggle-group.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { ToggleGroup } from \"@/components/ui/toggle-group\";\n\nexport default function Example() {\n  const [formats,setFormats] = useState<string[]>([\"bold\"]);\n  return (<div className=\"space-y-3 text-center\"><ToggleGroup label=\"Text formatting\" multiple options={[{value:\"bold\",label:\"Bold\"},{value:\"italic\",label:\"Italic\"},{value:\"underline\",label:\"Underline\"}]} defaultValue={[\"bold\"]} onValueChange={setFormats}/><p role=\"status\" className=\"text-sm text-slate-600\">{formats.join(\", \")||\"None\"}</p></div>);\n}\n",
    "source": "\"use client\";\nimport { useState } from \"react\";\nexport interface ToggleOption { value:string; label:string; disabled?:boolean }\nexport interface ToggleGroupProps { label:string; options:ToggleOption[]; value?:string[]; defaultValue?:string[]; multiple?:boolean; onValueChange?:(value:string[])=>void }\nexport function ToggleGroup({label,options,value,defaultValue=[],multiple=false,onValueChange}:ToggleGroupProps){\n const [local,setLocal]=useState(defaultValue),current=value??local;\n function change(v:string){const selected=current.includes(v),next=multiple?(selected?current.filter(x=>x!==v):[...current,v]):selected?[]:[v];if(value===undefined)setLocal(next);onValueChange?.(next)}\n return <div role=\"group\" aria-label={label} className=\"inline-flex max-w-full flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1\">{options.map(option=><button key={option.value} type=\"button\" aria-pressed={current.includes(option.value)} disabled={option.disabled} onClick={()=>change(option.value)} className={\"rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:opacity-50 \"+(current.includes(option.value)?\"bg-white text-indigo-700 shadow-sm\":\"text-slate-700 hover:bg-white/70\")}>{option.label}</button>)}</div>\n}\n",
    "api": "export interface ToggleOption { value:string; label:string; disabled?:boolean }\n\nexport interface ToggleGroupProps { label:string; options:ToggleOption[]; value?:string[]; defaultValue?:string[]; multiple?:boolean; onValueChange?:(value:string[])=>void }\n\nexport function ToggleGroup({label,options,value,defaultValue=[],multiple=false,onValueChange}:ToggleGroupProps)",
    "note": "Single- or multiple-selection toggle buttons with aria-pressed state and controlled value.",
    "dependencies": []
  },
  {
    "name": "input-group",
    "type": "registry:ui",
    "title": "Input Group",
    "description": "Native text input with prefix, suffix and accessible label; forwards native input props.",
    "files": [
      {
        "path": "registry/ui/input-group.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { InputGroup } from \"@/components/ui/input-group\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-sm space-y-4\"><InputGroup label=\"Website\" leading=\"https://\" placeholder=\"example.com\"/><InputGroup label=\"Budget\" leading=\"$\" trailing=\"USD\" type=\"number\" min={0} defaultValue={120}/></div>);\n}\n",
    "source": "import { useId, type InputHTMLAttributes, type ReactNode } from \"react\";\nexport interface InputGroupProps extends InputHTMLAttributes<HTMLInputElement> { label:string; leading?:ReactNode; trailing?:ReactNode }\nexport function InputGroup({label,leading,trailing,id,className=\"\",...props}:InputGroupProps){\n const generated=useId(),inputId=id??generated;\n return <div className=\"w-full space-y-1.5\"><label htmlFor={inputId} className=\"block text-sm font-medium text-slate-900\">{label}</label><div className=\"flex min-w-0 items-center rounded-lg border border-slate-300 bg-white text-slate-900 focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-100\">{leading&&<span aria-hidden=\"true\" className=\"shrink-0 border-r border-slate-200 px-3 py-2 text-sm text-slate-600\">{leading}</span>}<input {...props} id={inputId} className={\"min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-slate-500 disabled:opacity-60 \"+className}/>{trailing&&<span aria-hidden=\"true\" className=\"shrink-0 border-l border-slate-200 px-3 py-2 text-sm text-slate-600\">{trailing}</span>}</div></div>\n}\n",
    "api": "export interface InputGroupProps extends InputHTMLAttributes<HTMLInputElement> { label:string; leading?:ReactNode; trailing?:ReactNode }\n\nexport function InputGroup({label,leading,trailing,id,className=\"\",...props}:InputGroupProps)",
    "note": "Native text input with prefix, suffix and accessible label; forwards native input props.",
    "dependencies": []
  },
  {
    "name": "password-input",
    "type": "registry:ui",
    "title": "Password Input",
    "description": "Native password input with a labelled show/hide control, autocomplete and input props.",
    "files": [
      {
        "path": "registry/ui/password-input.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { PasswordInput } from \"@/components/ui/password-input\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-sm\"><PasswordInput label=\"Password\" placeholder=\"Enter password\" autoComplete=\"new-password\"/></div>);\n}\n",
    "source": "\"use client\";\nimport {useState,useId,type InputHTMLAttributes} from \"react\";\nexport interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>,\"type\"> { label:string }\nexport function PasswordInput({label,id,className=\"\",autoComplete=\"current-password\",...props}:PasswordInputProps){\n const [visible,setVisible]=useState(false),generated=useId(),inputId=id??generated;\n return <div className=\"w-full space-y-1.5\"><label htmlFor={inputId} className=\"block text-sm font-medium text-slate-900\">{label}</label><div className=\"flex min-w-0 rounded-lg border border-slate-300 bg-white focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-100\"><input {...props} id={inputId} autoComplete={autoComplete} type={visible?\"text\":\"password\"} className={\"min-w-0 flex-1 rounded-l-lg px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-500 \"+className}/><button type=\"button\" aria-controls={inputId} aria-label={visible?\"Hide password\":\"Show password\"} onClick={()=>setVisible(v=>!v)} className=\"shrink-0 rounded-r-lg border-l border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-indigo-600\">{visible?\"Hide\":\"Show\"}</button></div></div>\n}\n",
    "api": "export interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>,\"type\"> { label:string }\n\nexport function PasswordInput({label,id,className=\"\",autoComplete=\"current-password\",...props}:PasswordInputProps)",
    "note": "Native password input with a labelled show/hide control, autocomplete and input props.",
    "dependencies": []
  },
  {
    "name": "input-otp",
    "type": "registry:ui",
    "title": "Input OTP",
    "description": "One accessible numeric input styled as segmented verification code cells, allowing typing and paste.",
    "files": [
      {
        "path": "registry/ui/input-otp.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { InputOTP } from \"@/components/ui/input-otp\";\n\nexport default function Example() {\n  const [otp,setOtp] = useState(\"\");\n  return (<div className=\"w-full max-w-sm space-y-3\"><InputOTP label=\"Verification code\" onValueChange={setOtp}/><p role=\"status\" className=\"text-sm text-slate-600\">{otp.length===6?\"Code complete\":otp.length+\" of 6 digits\"}</p></div>);\n}\n",
    "source": "\"use client\";\nimport {useId,useState} from \"react\";\nexport interface InputOTPProps { label:string; length?:number; value?:string; defaultValue?:string; onValueChange?:(value:string)=>void; disabled?:boolean }\nexport function InputOTP({label,length=6,value,defaultValue=\"\",onValueChange,disabled}:InputOTPProps){\n const [local,setLocal]=useState(defaultValue),id=useId(),size=Math.max(1,Math.min(8,Math.trunc(length)||6)),current=(value??local).replace(/\\D/g,\"\").slice(0,size);\n function update(raw:string){const next=raw.replace(/\\D/g,\"\").slice(0,size);if(value===undefined)setLocal(next);onValueChange?.(next)}\n return <div className=\"w-full max-w-sm space-y-2\"><label htmlFor={id} className=\"block text-sm font-medium text-slate-900\">{label}</label><div className=\"relative flex gap-1 rounded-lg focus-within:ring-2 focus-within:ring-indigo-600\"><input id={id} type=\"text\" inputMode=\"numeric\" autoComplete=\"one-time-code\" pattern=\"[0-9]*\" maxLength={size} value={current} onChange={e=>update(e.target.value)} disabled={disabled} className=\"absolute inset-0 z-10 h-full w-full cursor-text opacity-0\"/>{Array.from({length:size},(_,i)=><span key={i} aria-hidden=\"true\" className={\"grid min-w-0 flex-1 place-items-center rounded-md border bg-white py-3 font-mono text-lg font-semibold text-slate-900 \"+(i===current.length?\"border-indigo-600\":\"border-slate-300\")}>{current[i]??\"–\"}</span>)}</div><p className=\"text-xs text-slate-600\">Enter {size} digits.</p></div>\n}\n",
    "api": "export interface InputOTPProps { label:string; length?:number; value?:string; defaultValue?:string; onValueChange?:(value:string)=>void; disabled?:boolean }\n\nexport function InputOTP({label,length=6,value,defaultValue=\"\",onValueChange,disabled}:InputOTPProps)",
    "note": "One accessible numeric input styled as segmented verification code cells, allowing typing and paste.",
    "dependencies": []
  },
  {
    "name": "combobox",
    "type": "registry:ui",
    "title": "Combobox",
    "description": "Searchable single selection with accessible combobox/listbox semantics and arrow-key selection.",
    "files": [
      {
        "path": "registry/ui/combobox.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Combobox } from \"@/components/ui/combobox\";\n\nexport default function Example() {\n  const [framework,setFramework] = useState(\"\");\n  return (<div className=\"min-h-56 w-full max-w-sm space-y-3\"><Combobox label=\"Choose framework\" options={[{value:\"react\",label:\"React\"},{value:\"vue\",label:\"Vue\"},{value:\"svelte\",label:\"Svelte\"},{value:\"solid\",label:\"Solid\"}]} onValueChange={setFramework}/><p role=\"status\" className=\"text-sm text-slate-600\">{framework||\"No selection\"}</p></div>);\n}\n",
    "source": "\"use client\";\nimport {useId,useState,useRef,useEffect} from \"react\";\nexport interface ComboboxOption { value:string; label:string; disabled?:boolean }\nexport interface ComboboxProps { label:string; options:ComboboxOption[]; value?:string; defaultValue?:string; onValueChange?:(value:string)=>void }\nexport function Combobox({label,options,value,defaultValue=\"\",onValueChange}:ComboboxProps){\n const [local,setLocal]=useState(defaultValue),[query,setQuery]=useState(\"\"),[open,setOpen]=useState(false),[active,setActive]=useState(0);const root=useRef<HTMLDivElement>(null),id=useId(),current=value??local,selected=options.find(o=>o.value===current);\n const list=open?options.filter(o=>o.label.toLowerCase().includes(query.toLowerCase())):[],enabled=list.filter(o=>!o.disabled),chosen=enabled[active];\n const choose=(o:ComboboxOption)=>{if(value===undefined)setLocal(o.value);onValueChange?.(o.value);setOpen(false);setQuery(\"\");setActive(0)};\n useEffect(()=>{if(!open)return;const close=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setOpen(false)};document.addEventListener(\"pointerdown\",close);return()=>document.removeEventListener(\"pointerdown\",close)},[open]);\n return <div ref={root} className=\"relative w-full max-w-sm space-y-1.5\" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setOpen(false)}}><label htmlFor={id} className=\"text-sm font-medium text-slate-900\">{label}</label><input id={id} role=\"combobox\" aria-autocomplete=\"list\" aria-expanded={open} aria-controls={id+\"-list\"} aria-activedescendant={open&&chosen?id+\"-\"+list.indexOf(chosen):undefined} placeholder=\"Search options…\" value={open?query:selected?.label??\"\"} onFocus={()=>{setQuery(\"\");setActive(0);setOpen(true)}} onChange={e=>{setQuery(e.target.value);setActive(0);setOpen(true)}} onKeyDown={e=>{if(e.key===\"Escape\"){setOpen(false);e.preventDefault()}else if(e.key===\"ArrowDown\"||e.key===\"ArrowUp\"){e.preventDefault();if(!open){setQuery(\"\");setOpen(true);setActive(0)}else if(enabled.length)setActive(i=>(i+(e.key===\"ArrowDown\"?1:-1)+enabled.length)%enabled.length)}else if(e.key===\"Enter\"&&open&&chosen){e.preventDefault();choose(chosen)}}} className=\"w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-2 focus:outline-indigo-600\"/><div id={id+\"-list\"} role=\"listbox\" aria-label={label+\" options\"} hidden={!open} className=\"absolute z-20 max-h-48 w-full overflow-auto rounded-lg border border-slate-200 bg-white p-1 shadow-lg\">{list.map((o,i)=><div key={o.value} id={id+\"-\"+i} role=\"option\" aria-selected={o.value===current} aria-disabled={o.disabled||undefined} onPointerDown={e=>e.preventDefault()} onClick={()=>!o.disabled&&choose(o)} className={\"rounded px-3 py-2 text-sm \"+(o.disabled?\"text-slate-400\":chosen?.value===o.value?\"cursor-pointer bg-indigo-50 text-indigo-800\":\"cursor-pointer text-slate-800 hover:bg-slate-100\")}>{o.label}{o.value===current&&<span aria-hidden=\"true\" className=\"float-right\">✓</span>}</div>)}{!list.length&&<p className=\"px-3 py-2 text-sm text-slate-600\" role=\"status\">No matches</p>}</div></div>\n}\n",
    "api": "export interface ComboboxOption { value:string; label:string; disabled?:boolean }\n\nexport interface ComboboxProps { label:string; options:ComboboxOption[]; value?:string; defaultValue?:string; onValueChange?:(value:string)=>void }\n\nexport function Combobox({label,options,value,defaultValue=\"\",onValueChange}:ComboboxProps)",
    "note": "Searchable single selection with accessible combobox/listbox semantics and arrow-key selection.",
    "dependencies": []
  },
  {
    "name": "spinner",
    "type": "registry:ui",
    "title": "Spinner",
    "description": "Indeterminate loading indicator with accessible status label and reduced-motion support.",
    "files": [
      {
        "path": "registry/ui/spinner.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Feedback",
    "usage": "\"use client\";\nimport { Spinner } from \"@/components/ui/spinner\";\n\nexport default function Example() {\n  return (<div className=\"flex flex-wrap items-center justify-center gap-5\"><Spinner size=\"sm\" label=\"Saving\"/><Spinner label=\"Loading\"/><Spinner size=\"lg\" label=\"Syncing\"/></div>);\n}\n",
    "source": "export interface SpinnerProps { label?:string; size?:\"sm\"|\"md\"|\"lg\"; className?:string }\nexport function Spinner({label=\"Loading\",size=\"md\",className=\"\"}:SpinnerProps){\n const sizeClass={sm:\"size-4\",md:\"size-6\",lg:\"size-9\"}[size];\n return <span role=\"status\" className={\"inline-flex items-center gap-2 text-sm text-slate-700 \"+className}><span aria-hidden=\"true\" className={sizeClass+\" shrink-0 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-700 motion-reduce:animate-none\"}/><span>{label}</span></span>\n}\n",
    "api": "export interface SpinnerProps { label?:string; size?:\"sm\"|\"md\"|\"lg\"; className?:string }\n\nexport function Spinner({label=\"Loading\",size=\"md\",className=\"\"}:SpinnerProps)",
    "note": "Indeterminate loading indicator with accessible status label and reduced-motion support.",
    "dependencies": []
  },
  {
    "name": "scroll-area",
    "type": "registry:ui",
    "title": "Scroll Area",
    "description": "Native keyboard-scrollable region with an accessible name and configurable content height.",
    "files": [
      {
        "path": "registry/ui/scroll-area.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { ScrollArea } from \"@/components/ui/scroll-area\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-xs\"><ScrollArea label=\"Project files\" height={168}>{Array.from({length:12},(_,i)=><div key={i} className=\"border-b border-slate-100 px-4 py-2 text-sm text-slate-800\">Project file {String(i+1).padStart(2,\"0\")}.pdf</div>)}</ScrollArea></div>);\n}\n",
    "source": "import type { CSSProperties, ReactNode } from \"react\";\nexport interface ScrollAreaProps { label:string; children:ReactNode; height?:number|string; className?:string; style?:CSSProperties }\nexport function ScrollArea({label,children,height=200,className=\"\",style}:ScrollAreaProps){\n return <div tabIndex={0} role=\"region\" aria-label={label} style={{maxHeight:height,...style}} className={\"w-full overflow-auto overscroll-contain rounded-lg border border-slate-300 bg-white focus-visible:outline-2 focus-visible:outline-indigo-600 [scrollbar-color:#94a3b8_transparent] [scrollbar-width:thin] \"+className}>{children}</div>\n}\n",
    "api": "export interface ScrollAreaProps { label:string; children:ReactNode; height?:number|string; className?:string; style?:CSSProperties }\n\nexport function ScrollArea({label,children,height=200,className=\"\",style}:ScrollAreaProps)",
    "note": "Native keyboard-scrollable region with an accessible name and configurable content height.",
    "dependencies": []
  },
  {
    "name": "button-group",
    "type": "registry:ui",
    "title": "Button Group",
    "description": "Connected native action buttons with horizontal or vertical layout and individual disabled states.",
    "files": [
      {
        "path": "registry/ui/button-group.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { ButtonGroup } from \"@/components/ui/button-group\";\n\nexport default function Example() {\n  const [documentAction,setDocumentAction] = useState(\"\");\n  return (<div className=\"space-y-3 text-center\"><ButtonGroup label=\"Document actions\" items={[{id:\"copy\",label:\"Copy\"},{id:\"share\",label:\"Share\"},{id:\"export\",label:\"Export\"}]} onAction={setDocumentAction}/><p role=\"status\" className=\"text-sm text-slate-600\">{documentAction||\"Select an action\"}</p></div>);\n}\n",
    "source": "\"use client\";\nimport type { ReactNode } from \"react\";\nexport interface ButtonGroupItem { id:string; label:ReactNode; disabled?:boolean }\nexport interface ButtonGroupProps { label:string; items:ButtonGroupItem[]; orientation?:\"horizontal\"|\"vertical\"; onAction?:(id:string)=>void }\nexport function ButtonGroup({label,items,orientation=\"horizontal\",onAction}:ButtonGroupProps){\n const vertical=orientation===\"vertical\";\n return <div role=\"group\" aria-label={label} className={\"inline-flex max-w-full rounded-lg border border-slate-300 bg-white \"+(vertical?\"flex-col divide-y\":\"flex-wrap divide-x\")+\" divide-slate-300\"}>{items.map(item=><button key={item.id} type=\"button\" disabled={item.disabled} onClick={()=>onAction?.(item.id)} className=\"relative min-w-0 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:opacity-50\">{item.label}</button>)}</div>\n}\n",
    "api": "export interface ButtonGroupItem { id:string; label:ReactNode; disabled?:boolean }\n\nexport interface ButtonGroupProps { label:string; items:ButtonGroupItem[]; orientation?:\"horizontal\"|\"vertical\"; onAction?:(id:string)=>void }\n\nexport function ButtonGroup({label,items,orientation=\"horizontal\",onAction}:ButtonGroupProps)",
    "note": "Connected native action buttons with horizontal or vertical layout and individual disabled states.",
    "dependencies": []
  },
  {
    "name": "field",
    "type": "registry:ui",
    "title": "Field",
    "description": "Accessible label, help text and validation message with forwarded ARIA bindings for a custom control.",
    "files": [
      {
        "path": "registry/ui/field.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { useState } from \"react\";\nimport { Field } from \"@/components/ui/field\";\n\nexport default function Example() {\n  const [email,setEmail] = useState(\"\");\n  return (<div className=\"w-full max-w-sm\"><Field label=\"Email address\" description=\"Used for account notifications.\" error={email&&!email.includes(\"@\")?\"Enter a valid email address.\":undefined} required>{props=><input {...props} type=\"email\" value={email} onChange={e=>setEmail(e.target.value)} className=\"w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 aria-[invalid=true]:border-red-700 focus-visible:outline-2 focus-visible:outline-indigo-600\" placeholder=\"name@example.com\"/>}</Field></div>);\n}\n",
    "source": "import {useId,type ReactNode} from \"react\";\nexport interface FieldControlProps { id:string; \"aria-describedby\"?:string; \"aria-invalid\"?:true; required?:boolean }\nexport interface FieldProps { label:string; description?:string; error?:string; required?:boolean; children:(props:FieldControlProps)=>ReactNode }\nexport function Field({label,description,error,required,children}:FieldProps){\n const id=useId(),descId=id+\"-description\",errorId=id+\"-error\",describedBy=[description?descId:null,error?errorId:null].filter(Boolean).join(\" \")||undefined;\n return <div className=\"w-full space-y-1.5\"><label htmlFor={id} className=\"block text-sm font-medium text-slate-900\">{label}{required&&<span aria-hidden=\"true\" className=\"ml-1 text-red-700\">*</span>}</label>{description&&<p id={descId} className=\"text-xs text-slate-600\">{description}</p>}{children({id,\"aria-describedby\":describedBy,\"aria-invalid\":error?true:undefined,required})}{error&&<p id={errorId} role=\"alert\" className=\"text-xs font-medium text-red-700\">{error}</p>}</div>\n}\n",
    "api": "export interface FieldControlProps { id:string; \"aria-describedby\"?:string; \"aria-invalid\"?:true; required?:boolean }\n\nexport interface FieldProps { label:string; description?:string; error?:string; required?:boolean; children:(props:FieldControlProps)=>ReactNode }\n\nexport function Field({label,description,error,required,children}:FieldProps)",
    "note": "Accessible label, help text and validation message with forwarded ARIA bindings for a custom control.",
    "dependencies": []
  },
  {
    "name": "calendar",
    "type": "registry:ui",
    "title": "Calendar",
    "description": "Month navigation and single-date selection with localized date labels and optional controlled ISO value.",
    "files": [
      {
        "path": "registry/ui/calendar.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Inputs & actions",
    "usage": "\"use client\";\nimport { Calendar } from \"@/components/ui/calendar\";\n\nexport default function Example() {\n  return (<Calendar label=\"Appointment date\" defaultValue=\"2026-12-25\"/>);\n}\n",
    "source": "\"use client\";\nimport {useState} from \"react\";\nexport interface CalendarProps { label?:string; value?:string; defaultValue?:string; onValueChange?:(date:string)=>void; locale?:string }\nfunction dateFrom(value?:string){const parts=value?.match(/^(\\d{4})-(\\d{2})-(\\d{2})$/);if(parts){const d=new Date(Number(parts[1]),Number(parts[2])-1,Number(parts[3]));if(d.getFullYear()===Number(parts[1])&&d.getMonth()===Number(parts[2])-1&&d.getDate()===Number(parts[3]))return d}return new Date()}\nfunction iso(date:Date){return String(date.getFullYear()).padStart(4,\"0\")+\"-\"+String(date.getMonth()+1).padStart(2,\"0\")+\"-\"+String(date.getDate()).padStart(2,\"0\")}\nexport function Calendar({label=\"Calendar\",value,defaultValue,onValueChange,locale=\"en-US\"}:CalendarProps){\n const [local,setLocal]=useState(defaultValue??\"\"),[month,setMonth]=useState(()=>{const d=dateFrom(value??defaultValue);return new Date(d.getFullYear(),d.getMonth(),1)}),current=value??local;\n const y=month.getFullYear(),m=month.getMonth(),start=month.getDay(),days=new Date(y,m+1,0).getDate(),fmt=new Intl.DateTimeFormat(locale,{month:\"long\",year:\"numeric\"}),dayFmt=new Intl.DateTimeFormat(locale,{dateStyle:\"full\"}),weekFmt=new Intl.DateTimeFormat(locale,{weekday:\"short\"});\n return <section aria-label={label} className=\"w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3 text-slate-900 shadow-sm\"><header className=\"mb-2 flex items-center justify-between gap-2\"><button type=\"button\" aria-label=\"Previous month\" onClick={()=>setMonth(new Date(y,m-1,1))} className=\"rounded-md border border-slate-200 px-2.5 py-1 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600\">‹</button><h3 aria-live=\"polite\" className=\"text-sm font-semibold\">{fmt.format(month)}</h3><button type=\"button\" aria-label=\"Next month\" onClick={()=>setMonth(new Date(y,m+1,1))} className=\"rounded-md border border-slate-200 px-2.5 py-1 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600\">›</button></header><div className=\"grid grid-cols-7 gap-1 text-center\">{Array.from({length:7},(_,i)=><span key={\"w\"+i} className=\"py-1 text-[11px] font-medium text-slate-600\">{weekFmt.format(new Date(2024,0,7+i))}</span>)}{Array.from({length:start},(_,i)=><div key={\"blank\"+i} aria-hidden=\"true\"/>)}{Array.from({length:days},(_,i)=>{const date=new Date(y,m,i+1),day=iso(date),chosen=current===day;return <button key={day} type=\"button\" aria-pressed={chosen} aria-label={dayFmt.format(date)} onClick={()=>{if(value===undefined)setLocal(day);onValueChange?.(day)}} className={\"aspect-square rounded-md text-xs font-medium focus-visible:outline-2 focus-visible:outline-indigo-600 \"+(chosen?\"bg-indigo-700 text-white\":\"text-slate-900 hover:bg-indigo-50\")}>{i+1}</button>})}</div><p role=\"status\" className=\"mt-2 border-t border-slate-200 pt-2 text-xs text-slate-600\">{current?\"Selected: \"+current:\"Choose a date\"}</p></section>\n}\n",
    "api": "export interface CalendarProps { label?:string; value?:string; defaultValue?:string; onValueChange?:(date:string)=>void; locale?:string }\n\nexport function Calendar({label=\"Calendar\",value,defaultValue,onValueChange,locale=\"en-US\"}:CalendarProps)",
    "note": "Month navigation and single-date selection with localized date labels and optional controlled ISO value.",
    "dependencies": []
  },
  {
    "name": "aspect-ratio",
    "type": "registry:ui",
    "title": "Aspect Ratio",
    "description": "Responsive content container with an adjustable aspect ratio and native CSS sizing.",
    "files": [
      {
        "path": "registry/ui/aspect-ratio.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { AspectRatio } from \"@/components/ui/aspect-ratio\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-sm space-y-2\"><AspectRatio ratio={16/9} className=\"border border-slate-300 bg-slate-100\"><div className=\"grid h-full place-items-center\"><span className=\"rounded-md border border-slate-300 bg-white px-3 py-1 font-mono text-sm text-slate-700\">16 : 9</span></div></AspectRatio><p className=\"text-xs text-slate-600\">Responsive media container</p></div>);\n}\n",
    "source": "import type { ReactNode } from \"react\";\nexport interface AspectRatioProps { ratio?:number; children:ReactNode; className?:string }\nexport function AspectRatio({ratio=16/9,children,className=\"\"}:AspectRatioProps){\n const safe=Number.isFinite(ratio)&&ratio>0?ratio:16/9;\n return <div style={{aspectRatio:safe}} className={\"relative w-full overflow-hidden rounded-lg \"+className}><div className=\"absolute inset-0\">{children}</div></div>\n}\n",
    "api": "export interface AspectRatioProps { ratio?:number; children:ReactNode; className?:string }\n\nexport function AspectRatio({ratio=16/9,children,className=\"\"}:AspectRatioProps)",
    "note": "Responsive content container with an adjustable aspect ratio and native CSS sizing.",
    "dependencies": []
  },
  {
    "name": "kbd",
    "type": "registry:ui",
    "title": "Keyboard Key",
    "description": "Semantic keyboard key labels with optional compact grouping.",
    "files": [
      {
        "path": "registry/ui/kbd.tsx",
        "type": "registry:ui"
      }
    ],
    "group": "Layout & data",
    "usage": "\"use client\";\nimport { Kbd, KbdGroup } from \"@/components/ui/kbd\";\n\nexport default function Example() {\n  return (<div className=\"w-full max-w-xs space-y-3\"><div className=\"flex items-center justify-between\"><span className=\"text-sm text-slate-700\">Search</span><KbdGroup label=\"Control K\"><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup></div><div className=\"flex items-center justify-between\"><span className=\"text-sm text-slate-700\">Dismiss</span><Kbd>Esc</Kbd></div></div>);\n}\n",
    "source": "import type { ReactNode } from \"react\";\nexport interface KbdProps { children:ReactNode; className?:string }\nexport function Kbd({children,className=\"\"}:KbdProps){\n return <kbd className={\"inline-flex min-h-6 min-w-6 items-center justify-center rounded-md border border-slate-300 border-b-2 bg-white px-1.5 font-mono text-xs font-medium text-slate-700 \"+className}>{children}</kbd>\n}\nexport function KbdGroup({children,label=\"Keyboard shortcut\"}:{children:ReactNode;label?:string}){\n return <span role=\"group\" aria-label={label} className=\"inline-flex flex-wrap items-center gap-1\">{children}</span>\n}\n",
    "api": "export interface KbdProps { children:ReactNode; className?:string }\n\nexport function Kbd({children,className=\"\"}:KbdProps)\n\nexport function KbdGroup({children,label=\"Keyboard shortcut\"}:{children:ReactNode;label?:string})",
    "note": "Semantic keyboard key labels with optional compact grouping.",
    "dependencies": []
  }
];
