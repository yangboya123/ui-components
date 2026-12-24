"use client";

import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type MouseEvent, type MouseEventHandler, type ReactElement, type ReactNode } from "react";

export interface DialogProps {
  title: string;
  description?: string;
  trigger?: ReactNode;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

type TriggerProps = { onClick?: MouseEventHandler };

export function Dialog({ title, description, trigger, children, open, defaultOpen = false, onOpenChange, className = "" }: DialogProps) {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  function setIsOpen(next: boolean) {
    if (isOpen === next) return;
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  }

  function handleTriggerClick(event: MouseEvent) {
    const triggerProps = isValidElement<TriggerProps>(trigger) ? trigger.props : undefined;
    triggerProps?.onClick?.(event);
    if (!event.defaultPrevented) setIsOpen(true);
  }

  const triggerNode = isValidElement(trigger)
    ? cloneElement(trigger as ReactElement<TriggerProps>, { onClick: handleTriggerClick })
    : trigger ?? <button type="button" onClick={() => setIsOpen(true)} className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2">Open dialog</button>;

  useEffect(() => {
    const element = dialogRef.current;
    if (!element) return;
    if (isOpen && !element.open) element.showModal();
    if (!isOpen && element.open) element.close();
  }, [isOpen]);

  return (
    <>
      {triggerNode}
      <dialog
        ref={dialogRef}
        aria-labelledby={id + "-title"}
        aria-describedby={description ? id + "-description" : undefined}
        onCancel={(event) => { event.preventDefault(); setIsOpen(false); }}
        onClose={() => setIsOpen(false)}
        className={`w-[min(32rem,calc(100%-2rem))] rounded-2xl border border-slate-200 bg-white p-0 text-slate-950 shadow-2xl backdrop:bg-slate-950/50 ${className}`}
      >
        <div className="space-y-2 p-6">
          <h2 id={id + "-title"} className="text-lg font-semibold">{title}</h2>
          {description ? <p id={id + "-description"} className="text-sm leading-6 text-slate-600">{description}</p> : null}
          <div className="pt-2">{children}</div>
          <div className="flex justify-end pt-4">
            <button type="button" onClick={() => setIsOpen(false)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500">Close</button>
          </div>
        </div>
      </dialog>
    </>
  );
}

export default Dialog;
