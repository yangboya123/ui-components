"use client";

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  label?: string;
  className?: string;
}

export function Pagination({ page, pageCount, onPageChange, label = "Pagination", className = "" }: PaginationProps) {
  const count = Math.max(1, Math.floor(pageCount));
  const current = Math.min(count, Math.max(1, Math.floor(page)));

  return (
    <nav aria-label={label} className={`flex items-center gap-2 ${className}`}>
      <button type="button" disabled={current <= 1} onClick={() => onPageChange(current - 1)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40">Previous</button>
      <span aria-live="polite" className="min-w-20 text-center text-sm text-slate-600">Page {current} of {count}</span>
      <button type="button" disabled={current >= count} onClick={() => onPageChange(current + 1)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40">Next</button>
    </nav>
  );
}

export default Pagination;
