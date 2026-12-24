import type { ReactNode } from "react";

export interface AccordionItemProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export function AccordionItem({ title, children, defaultOpen = false, className = "" }: AccordionItemProps) {
  return (
    <details open={defaultOpen} className={`group border-b border-slate-200 ${className}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500">
        <span>{title}</span>
        <span aria-hidden="true" className="text-slate-500 transition-transform group-open:rotate-45">＋</span>
      </summary>
      <div className="pb-4 text-sm leading-6 text-slate-600">{children}</div>
    </details>
  );
}

export default AccordionItem;
