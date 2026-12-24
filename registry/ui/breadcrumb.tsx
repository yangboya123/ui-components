import type { ReactNode } from "react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  label?: string;
  separator?: ReactNode;
  className?: string;
}

export function Breadcrumb({ items, label = "Breadcrumb", separator = "/", className = "" }: BreadcrumbProps) {
  return (
    <nav aria-label={label} className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li key={item.label + index} className="inline-flex items-center gap-2">
              {current || !item.href
                ? <span aria-current={current ? "page" : undefined} className={current ? "font-medium text-slate-950" : ""}>{item.label}</span>
                : <a href={item.href} className="rounded-sm hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500">{item.label}</a>}
              {!current ? <span aria-hidden="true" className="text-slate-400">{separator}</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
