import type { ReactNode } from "react";

export interface BentoWorkspaceProps {
  title?: string;
  action?: ReactNode;
  className?: string;
}

export function BentoWorkspace({ title = "Monday, in focus", action, className = "" }: BentoWorkspaceProps) {
  return (
    <section aria-label="Workspace overview" className={`mx-auto max-w-4xl space-y-5 rounded-[30px] bg-[#f4f3ee] p-4 text-[#191b1d] sm:p-6 ${className}`}>
      <header className="flex flex-wrap items-end justify-between gap-4 px-1">
        <div><p className="text-xs font-medium text-[#77796f]">Workspace / Overview</p><h2 className="mt-1 text-2xl font-semibold tracking-[-.04em] sm:text-3xl">{title}</h2></div>
        {action ?? <button type="button" className="rounded-full bg-[#1c2926] px-4 py-2 text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700">Open workspace</button>}
      </header>
      <div className="grid gap-3 md:grid-cols-12 md:auto-rows-[116px]">
        <article className="relative overflow-hidden rounded-[22px] bg-[#c9f27b] p-5 md:col-span-7 md:row-span-2">
          <p className="text-xs font-semibold text-[#35451f]">PROJECT / NORTHSTAR</p><h3 className="mt-3 max-w-sm text-3xl font-semibold leading-[.98] tracking-[-.055em]">A clearer view of the work ahead.</h3>
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between"><div><p className="text-xs text-[#3f5028]">This week</p><p className="mt-1 text-2xl font-semibold">68%</p></div><div aria-label="Weekly progress 68 percent" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={68} className="flex h-12 items-end gap-1.5">{[30,52,38,75,58,90,68].map((height,index)=><span key={index} aria-hidden="true" className={`w-3 rounded-t-full ${index===6?"bg-[#26352a]":"bg-[#526344]/35"}`} style={{height:height+"%"}} />)}</div></div>
        </article>
        <article className="flex flex-col justify-between rounded-[22px] bg-[#202c29] p-5 text-white md:col-span-5">
          <p className="text-xs text-white/60">Focus time</p><div><p className="text-4xl font-semibold tracking-[-.06em]">4h 20m</p><p className="mt-1 text-xs text-white/55">↑ 32 min from last week</p></div>
        </article>
        <article className="flex items-center justify-between rounded-[22px] bg-white p-5 md:col-span-5">
          <div><p className="text-xs text-[#77796f]">Next review</p><h3 className="mt-2 text-base font-semibold">Product direction</h3><p className="mt-1 text-xs text-[#77796f]">Today · 2:30 PM</p></div><span aria-hidden="true" className="grid size-11 place-items-center rounded-2xl bg-[#eee9df] text-lg">↗</span>
        </article>
        <article className="flex items-center gap-4 rounded-[22px] bg-[#e5e2dc] p-5 md:col-span-4"><span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-[#d1e6d3] text-sm font-semibold text-[#2b5035]">AL</span><div><p className="text-xs text-[#686b65]">Latest note</p><p className="mt-1 text-sm font-semibold">Ada left a comment</p></div></article>
        <article className="flex items-center justify-between gap-4 rounded-[22px] border border-[#dedbd3] bg-[#faf9f6] p-5 md:col-span-8"><div><p className="text-xs text-[#77796f]">Up next</p><p className="mt-1 text-sm font-semibold">Review the launch checklist</p></div><span className="whitespace-nowrap rounded-full bg-[#ecebe6] px-3 py-1.5 text-xs text-[#53564e]">3 tasks</span></article>
      </div>
    </section>
  );
}

export default BentoWorkspace;
