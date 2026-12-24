import type { HTMLAttributes, ReactNode } from "react";

export type AlertVariant = "info" | "success" | "warning" | "danger";

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  children?: ReactNode;
  variant?: AlertVariant;
  role?: "alert" | "status";
}

const variants: Record<AlertVariant, string> = {
  info: "border-sky-200 bg-sky-50 text-sky-950",
  success: "border-emerald-200 bg-emerald-50 text-emerald-950",
  warning: "border-amber-200 bg-amber-50 text-amber-950",
  danger: "border-red-200 bg-red-50 text-red-950",
};

export function Alert({ title, children, variant = "info", role = "status", className = "", ...props }: AlertProps) {
  return (
    <div {...props} role={role} className={`rounded-xl border p-4 ${variants[variant]} ${className}`}>
      <h3 className="font-semibold">{title}</h3>
      {children ? <div className="mt-1 text-sm leading-6 opacity-80">{children}</div> : null}
    </div>
  );
}

export default Alert;
