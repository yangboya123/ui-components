import { useId, type ReactNode } from "react";

export interface TooltipProps {
  content: string;
  children: ReactNode;
  className?: string;
}

export function Tooltip({ content, children, className = "" }: TooltipProps) {
  const id = useId();
  return (
    <span tabIndex={0} aria-describedby={id} className={`group relative inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 ${className}`}>
      {children}
      <span id={id} role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-950 px-2 py-1 text-xs text-white opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{content}</span>
    </span>
  );
}

export default Tooltip;
