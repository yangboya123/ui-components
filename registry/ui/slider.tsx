"use client";

import { useState, type ChangeEvent } from "react";

export interface SliderProps {
  label: string;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  disabled?: boolean;
  onValueChange?: (value: number) => void;
  className?: string;
}

export function Slider({ label, min = 0, max = 100, step = 1, value, defaultValue = 50, disabled = false, onValueChange, className = "" }: SliderProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const next = Number(event.target.value);
    if (!isControlled) setInternalValue(next);
    onValueChange?.(next);
  }

  return (
    <label className={`grid gap-2 text-sm text-slate-900 ${className}`}>
      <span className="flex justify-between gap-4"><span>{label}</span><output>{currentValue}</output></span>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={currentValue}
        disabled={disabled}
        onChange={handleChange}
        className="h-2 w-full cursor-pointer accent-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
      />
    </label>
  );
}

export default Slider;
