"use client";

import { useState } from "react";

export type ReviewDecision = "pending" | "accepted" | "rejected";

export interface ChangeReviewProps {
  file?: string;
  before?: string[];
  after?: string[];
  onDecision?: (decision: ReviewDecision) => void;
  className?: string;
}

export function ChangeReview({
  file = "theme.css",
  before = ["--surface: #fafafa;", "--radius: 8px;"],
  after = ["--surface: #f5f3ef;", "--radius: 16px;"],
  onDecision,
  className = "",
}: ChangeReviewProps) {
  const [decision, setDecision] = useState<ReviewDecision>("pending");

  function decide(next: ReviewDecision) {
    setDecision(next);
    onDecision?.(next);
  }

  return (
    <section aria-label="Change review" className={`mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#d9d9d4] bg-[#fcfcfa] text-[#22251f] shadow-sm ${className}`}>
      <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
        <div><p className="text-xs text-[#64685f]">Proposed change</p><h2 className="mt-1 font-mono text-base font-semibold">{file}</h2></div>
        <div className="flex gap-2 font-mono text-xs"><span className="text-[#9b3939]">−{before.length}</span><span className="text-[#28633c]">+{after.length}</span></div>
      </header>
      <div className="border-y border-[#d9d9d4] font-mono text-xs leading-6">
        {before.map((line, i) => <div key={i} className="flex gap-3 bg-[#fcebea] px-4 py-1 text-[#8e2828]"><span aria-hidden="true">−</span><code className="min-w-0 whitespace-pre-wrap break-all">{line}</code></div>)}
        {after.map((line, i) => <div key={i} className="flex gap-3 bg-[#e7f3e7] px-4 py-1 text-[#245b34]"><span aria-hidden="true">+</span><code className="min-w-0 whitespace-pre-wrap break-all">{line}</code></div>)}
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
        <span role="status" className="text-xs text-[#64685f]">{decision === "pending" ? "Awaiting your review" : decision === "accepted" ? "Change accepted" : "Change rejected"}</span>
        {decision === "pending" ? <div className="flex gap-2"><button type="button" onClick={() => decide("rejected")} className="rounded-lg border border-[#d9d9d4] px-3 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2">Reject</button><button type="button" onClick={() => decide("accepted")} className="rounded-lg bg-[#252e27] px-3 py-2 text-xs font-semibold text-white focus-visible:outline focus-visible:outline-2">Accept change</button></div> : <button type="button" onClick={() => decide("pending")} className="rounded-lg border border-[#d9d9d4] px-3 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2">Undo decision</button>}
      </footer>
    </section>
  );
}

export default ChangeReview;
