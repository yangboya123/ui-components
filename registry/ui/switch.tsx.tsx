"use client";

import { useId, useState } from "react";

export interface SwitchProps {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

export function Switch({ label, checked, defaultChecked = false, disabled = false, onCheckedChange, className = "" }: SwitchProps) {
  const id = useId();
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;

  function toggle() {
    if (disabled) return;
    const next = !isChecked;
    if (!isControlled) setInternalChecked(next);
    onCheckedChange?.(next);
  }

  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={isChecked}
      disabled={disabled}
      onClick={toggle}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${isChecked ? "bg-slate-950" : "bg-slate-300"} ${className}`}
    >
      <span aria-hidden="true" className={`inline-block size-5 rounded-full bg-white shadow transition-transform ${isChecked ? "translate-x-5" : "translate-x-0.5"}`} />
    </button>
  );
}

export default Switch;
