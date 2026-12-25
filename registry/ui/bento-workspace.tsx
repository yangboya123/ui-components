import type { ReactNode } from "react";

export interface WorkspaceData {
  project: string;
  headline: string;
  progress: number;
  history: number[];
  focusTime: string;
  focusChange: string;
  reviewTitle: string;
  reviewTime: string;
  noteInitials: string;
  note: string;
  nextTask: string;
  taskCount: number;
}

const defaults: WorkspaceData = {
  project: "Northstar",
  headline: "A clearer view of the work ahead.",
  progress: 68,
  history: [30, 52, 38, 75, 58, 90, 68],
  focusTime: "4h 20m",
  focusChange: "↑ 32 min from last week",
  reviewTitle: "Product direction",
  reviewTime: "Today · 2:30 PM",
  noteInitials: "AL",
  note: "Ada left a comment",
  nextTask: "Review the launch checklist",
  taskCount: 3,
};

export interface BentoWorkspaceProps {
  title?: string;
  data?: Partial<WorkspaceData>;
  action?: ReactNode;
  className?: string;
}

const clamp = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;

export function BentoWorkspace({ title = "Monday, in focus", data, action, className = "" }: BentoWorkspaceProps) {
  const workspace = { ...defaults, ...data };
  const progress = clamp(workspace.progress);
  const history = workspace.history.slice(-12).map(clamp);
  return (
    <section aria-label="Workspace overview" className={`mx-auto max-w-4xl space-y-5 rounded-[30px] bg-[#f4f3ee] p-4 text-[#191b1d] sm:p-6 ${className}`}>
      <header className="flex flex-wrap items-end justify-between gap-4 px-1">
        <div className="min-w-0"><p className="text-xs font-medium text-[#62665d]">Workspace / Overview</p><h2 className="mt-1 break-words text-2xl font-semibold tracking-[-.04em] sm:text-3xl">{title}</h2></div>
        {action}
      </header>
      <div className="grid gap-3 md:grid-cols-12 md:auto-rows-[minmax(116px,auto)]">
        <article className="flex min-h-[240px] min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-[22px] bg-[#c9f27b] p-5 md:col-span-7 md:row-span-2">
          <div><p className="text-xs font-semibold uppercase text-[#35451f]">Project / {workspace.project}</p><h3 className="mt-3 max-w-sm break-words text-3xl font-semibold leading-[.98] tracking-[-.055em]">{workspace.headline}</h3></div>
          <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs text-[#3f5028]">This week</p><p className="mt-1 text-2xl font-semibold">{progress}%</p></div><div aria-label="Weekly progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="flex h-12 min-w-0 max-w-[65%] flex-1 items-end justify-end gap-1">{(history.length ? history : [progress]).map((height,index,values)=><span key={index} aria-hidden="true" className={`w-3 min-w-0 rounded-t-full ${index===values.length-1?"bg-[#26352a]":"bg-[#526344]/35"}`} style={{height:height+"%"}} />)}</div></div>
        </article>
        <article className="flex min-w-0 flex-col justify-between rounded-[22px] bg-[#202c29] p-5 text-white md:col-span-5">
          <p className="text-xs text-white/60">Focus time</p><div><p className="break-words text-4xl font-semibold tracking-[-.06em]">{workspace.focusTime}</p><p className="mt-1 text-xs text-white/55">{workspace.focusChange}</p></div>
        </article>
        <article className="flex min-w-0 items-center justify-between gap-3 rounded-[22px] bg-white p-5 md:col-span-5">
          <div className="min-w-0"><p className="text-xs text-[#62665d]">Next review</p><h3 className="mt-2 break-words text-base font-semibold">{workspace.reviewTitle}</h3><p className="mt-1 text-xs text-[#62665d]">{workspace.reviewTime}</p></div><span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#eee9df] text-lg">↗</span>
        </article>
        <article className="flex min-w-0 items-center gap-4 rounded-[22px] bg-[#e5e2dc] p-5 md:col-span-4"><span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[#d1e6d3] text-sm font-semibold text-[#2b5035]">{workspace.noteInitials.slice(0,3)}</span><div className="min-w-0"><p className="text-xs text-[#555951]">Latest note</p><p className="mt-1 break-words text-sm font-semibold">{workspace.note}</p></div></article>
        <article className="flex min-w-0 flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[#dedbd3] bg-[#faf9f6] p-5 md:col-span-8"><div className="min-w-0"><p className="text-xs text-[#62665d]">Up next</p><p className="mt-1 break-words text-sm font-semibold">{workspace.nextTask}</p></div><span className="whitespace-nowrap rounded-full bg-[#ecebe6] px-3 py-1.5 text-xs text-[#53564e]">{Math.max(0,Math.floor(workspace.taskCount))} tasks</span></article>
      </div>
    </section>
  );
}

export default BentoWorkspace;
