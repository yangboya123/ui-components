"use client";

import { useId, useRef, useState, type ReactNode, type KeyboardEvent } from "react";

export interface TabItem {
  value: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

export function Tabs({ tabs, label, value, defaultValue, onValueChange, className = "" }: TabsProps) {
  const id = useId();
  const firstEnabled = tabs.find((tab) => !tab.disabled)?.value ?? "";
  const [internalValue, setInternalValue] = useState(defaultValue ?? firstEnabled);
  const selectedValue = value ?? internalValue;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function select(next: string) {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const enabled = tabs.map((tab, index) => ({ tab, index })).filter(({ tab }) => !tab.disabled);
    const position = enabled.findIndex(({ index }) => index === currentIndex);
    let nextPosition = position;
    if (event.key === "Home") nextPosition = 0;
    else if (event.key === "End") nextPosition = enabled.length - 1;
    else if (event.key === "ArrowRight") nextPosition = (position + 1) % enabled.length;
    else nextPosition = (position - 1 + enabled.length) % enabled.length;
    const next = enabled[nextPosition];
    if (next) {
      refs.current[next.index]?.focus();
      select(next.tab.value);
    }
  }

  return (
    <div className={className}>
      <div role="tablist" aria-label={label} className="flex gap-1 border-b border-slate-200">
        {tabs.map((tab, index) => {
          const selected = tab.value === selectedValue;
          return (
            <button
              key={tab.value}
              ref={(element) => { refs.current[index] = element; }}
              id={id + "-tab-" + tab.value}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={id + "-panel-" + tab.value}
              tabIndex={selected ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => select(tab.value)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 ${selected ? "border-slate-950 text-slate-950" : "border-transparent text-slate-600 hover:text-slate-950"} disabled:opacity-40`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => tab.value === selectedValue ? (
        <div key={tab.value} id={id + "-panel-" + tab.value} role="tabpanel" aria-labelledby={id + "-tab-" + tab.value} tabIndex={0} className="py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400">
          {tab.content}
        </div>
      ) : null)}
    </div>
  );
}

export default Tabs;
