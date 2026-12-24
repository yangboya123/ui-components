import type { HTMLAttributes } from "react";

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

export function Separator({ orientation = "horizontal", decorative = true, className = "", ...props }: SeparatorProps) {
  const vertical = orientation === "vertical";
  return (
    <div
      {...props}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      className={`shrink-0 bg-slate-200 ${vertical ? "h-full w-px" : "h-px w-full"} ${className}`}
    />
  );
}

export default Separator;
