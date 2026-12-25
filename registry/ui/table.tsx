import type { TableHTMLAttributes, HTMLAttributes, ThHTMLAttributes, TdHTMLAttributes } from "react";

export function Table({ className = "", ...props }: TableHTMLAttributes<HTMLTableElement>) {
  return <div className="w-full overflow-x-auto"><table {...props} className={`w-full caption-bottom border-collapse text-sm ${className}`} /></div>;
}

export function TableCaption({ className = "", ...props }: HTMLAttributes<HTMLTableCaptionElement>) {
  return <caption {...props} className={`mt-3 text-left text-xs text-slate-600 ${className}`} />;
}

export function TableHeader({ className = "", ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead {...props} className={`border-b border-slate-200 ${className}`} />;
}

export function TableBody({ className = "", ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props} className={`[&_tr:last-child]:border-0 ${className}`} />;
}

export function TableRow({ className = "", ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr {...props} className={`border-b border-slate-200 transition-colors hover:bg-slate-50 ${className}`} />;
}

export function TableHead({ className = "", scope = "col", ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th {...props} scope={scope} className={`h-11 px-3 text-left align-middle font-medium text-slate-600 ${className}`} />;
}

export function TableCell({ className = "", ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td {...props} className={`p-3 align-middle text-slate-800 ${className}`} />;
}
