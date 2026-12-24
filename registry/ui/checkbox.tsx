"use client";

import { useState } from "react";

export interface CheckboxProps {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

export function Checkbox({ label, checked, defaultChecked = false, disabled = false, onCheckedChange, className = "" }: CheckboxProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const value = isControlled ? checked : internalChecked;

  return (
    <label className={`inline-flex items-center gap-2 text-sm text-slate-900 ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${className}`}>
      <input
        type="checkbox"
        checked={value}
        disabled={disabled}
        onChange={(event) => {
          const next = event.target.checked;
          if (!isControlled) setInternalChecked(next);
          onCheckedChange?.(next);
        }}
        className="size-4 rounded border-slate-300 accent-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2"
      />
      <span>{label}</span>
    </label>
  );
}

export default Checkbox;
