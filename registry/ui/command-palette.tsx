"use client";

import { useEffect, useId, useMemo, useState, type KeyboardEvent } from "react";

export type PaletteAction = { icon: string; title: string; detail: string; key: string; group: string };

const defaultActions: PaletteAction[] = [
  { icon: "+", title: "Start a new project", detail: "Create a workspace from a prompt", key: "⌘ N", group: "Workspace" },
  { icon: "⌕", title: "Search the knowledge base", detail: "Find docs, notes, and decisions", key: "⌘ /", group: "Workspace" },
  { icon: "✳", title: "Change model", detail: "Choose speed, quality, or cost", key: "⌘ M", group: "Assistant" },
];

export interface CommandPaletteProps {
  actions?: PaletteAction[];
  onAction?: (action: PaletteAction) => void;
  placeholder?: string;
  className?: string;
}
export function CommandPalette({ actions = defaultActions, onAction, placeholder = "Search commands or type a question…", className = "" }: CommandPaletteProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Ready for a command");
  const [activeIndex, setActiveIndex] = useState(0);
  const visible = useMemo(
    () => actions.filter((a) => (a.title + " " + a.detail).toLowerCase().includes(query.toLowerCase())),
    [query, actions],
  );

  useEffect(() => setActiveIndex(0), [query, actions]);

  function run(action: PaletteAction | undefined) {
    if (!action) return;
    onAction?.(action);
    setStatus(action.title + (onAction ? " selected" : " opened"));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && visible.length) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % visible.length);
    } else if (event.key === "ArrowUp" && visible.length) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + visible.length) % visible.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(visible[activeIndex]);
    } else if (event.key === "Escape") {
      setQuery("");
      setStatus("Ready for a command");
    }
  }

  return (
    <section aria-label="Command palette" className={`mx-auto max-w-lg rounded-2xl border border-slate-700 bg-[#0c0e14] p-4 text-slate-100 shadow-2xl ${className}`}>
      <label className="flex items-center gap-3 rounded-xl border border-slate-700 bg-[#141722] px-3 py-3">
        <span aria-hidden="true">⌕</span>
        <input
          autoFocus
          aria-label="Search commands"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={true}
          aria-controls={id + "-actions"}
          aria-activedescendant={visible.length ? `${id}-action-${activeIndex}` : undefined}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
        <kbd className="rounded border border-slate-600 px-1.5 py-1 text-[10px] text-slate-400">⌘ K</kbd>
      </label>
      <div className="my-4 flex justify-between text-[10px] uppercase tracking-widest text-slate-400">
        <span>Quick actions</span><span>↑ ↓ navigate · ↵ run · esc clear</span>
      </div>
      <div id={id + "-actions"} role="listbox" aria-label="Quick actions" className="space-y-1">
        {visible.length ? visible.map((action, index) => (
          <button
            id={`${id}-action-${index}`}
            key={action.title}
            type="button"
            role="option"
            tabIndex={-1}
            aria-selected={activeIndex === index}
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => run(action)}
            className={activeIndex === index
              ? "flex w-full items-center gap-3 rounded-xl bg-slate-800 p-3 text-left"
              : "flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-slate-800"}
          >
            <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg border border-slate-700 text-indigo-300">{action.icon}</span>
            <span className="flex-1 text-sm">{action.title}<small className="block text-xs text-slate-400">{action.detail}</small></span>
            <kbd className="text-[10px] text-slate-400">{action.key}</kbd>
          </button>
        )) : <p className="px-3 py-5 text-center text-sm text-slate-400">No matching commands</p>}
      </div>
      <footer aria-live="polite" className="mt-3 border-t border-slate-800 pt-3 text-xs text-slate-400">{status}</footer>
    </section>
  );
}

export default CommandPalette;
