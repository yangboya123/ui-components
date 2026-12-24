import type { ReactNode } from "react";

export type ToastVariant = "info" | "success" | "warning" | "danger";

export interface ToastProps {
  title: string;
  description?: ReactNode;
  variant?: ToastVariant;
  onDismiss?: () => void;
  className?: string;
}

const variants: Record<ToastVariant, string> = {
  info: "border-sky-200 bg-white text-slate-950",
  success: "border-emerald-200 bg-white text-slate-950",
  warning: "border-amber-200 bg-white text-slate-950",
  danger: "border-red-200 bg-white text-slate-950",
};

export function Toast({ title, description, variant = "info", onDismiss, className = "" }: ToastProps) {
  return (
    <div role="status" aria-live="polite" className={`flex max-w-sm items-start gap-4 rounded-xl border p-4 shadow-lg ${variants[variant]} ${className}`}>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{title}</p>
        {description ? <div className="mt-1 text-sm text-slate-600">{description}</div> : null}
      </div>
      {onDismiss ? <button type="button" aria-label="Dismiss notification" onClick={onDismiss} className="rounded p-1 text-slate-500 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500">×</button> : null}
    </div>
  );
}

export default Toast;
