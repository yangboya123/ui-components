"use client";

import { useState } from "react";

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  label: string;
  name: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

export function RadioGroup({ label, name, options, value, defaultValue = "", onValueChange, className = "" }: RadioGroupProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const selected = isControlled ? value : internalValue;

  return (
    <fieldset className={`space-y-2 ${className}`}>
      <legend className="mb-2 text-sm font-medium text-slate-950">{label}</legend>
      {options.map((option) => (
        <label key={option.value} className={`flex items-center gap-2 text-sm ${option.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={selected === option.value}
            disabled={option.disabled}
            onChange={() => {
              if (!isControlled) setInternalValue(option.value);
              onValueChange?.(option.value);
            }}
            className="size-4 accent-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2"
          />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

export default RadioGroup;
