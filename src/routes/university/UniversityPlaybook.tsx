import { BookOpen, Download, FileText } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";

const SECTIONS = [
  {
    t: "What PLAYR blocks automatically",
    items: [
      "Deals in excluded sectors (gambling, alcohol under 21, tobacco, CBD/cannabis).",
      "Briefs without FTC-compliant disclosure text.",
      "Briefs scheduled during posted no-deal windows (finals, team travel).",
      "Payouts before content is approved and on-record.",
    ],
  },
  {
    t: "What escalates to human review",
    items: [
      "Any deal over $5,000 per athlete per cycle.",
      "New brands with no prior record on PLAYR.",
      "Rate counters exceeding 25% of original brief.",
      "Anything flagged by an athlete's advisor.",
    ],
  },
  {
    t: "Athlete protections",
    items: [
      "Athletes can pause all deals with a single toggle in their profile.",
      "Each offer includes a machine-readable and plain-language version.",
      "Benchmark rate is shown on every offer.",
      "Missed deadlines trigger a proactive call with the NIL office before any penalty.",
    ],
  },
];

export default function UniversityPlaybook() {
  return (
    <div className="max-w-[900px] mx-auto">
      <PageHeader
        eyebrow={<>NIL Playbook</>}
        title={
          <>
            Colorado's <span className="font-serif italic gradient-text">playbook</span>
          </>
        }
        description="Living document. Every update is versioned. Athletes, coaches, and partners all see the same thing."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-secondary hover:text-text-primary">
            <Download className="h-3 w-3" /> Export PDF
          </button>
        }
      />

      <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] text-text-muted">
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-400">
          v4.2 · Live
        </span>
        <span>Last updated Apr 22, 2026</span>
        <span>·</span>
        <span>Owner: Athletics Compliance</span>
      </div>

      <div className="mt-8 space-y-5">
        {SECTIONS.map((s) => (
          <div key={s.t} className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
            <div className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
              <BookOpen className="h-4 w-4 text-coral-500" />
              {s.t}
            </div>
            <ul className="mt-3 space-y-1.5">
              {s.items.map((it) => (
                <li key={it} className="flex items-start gap-2 text-[12.5px] text-text-secondary leading-relaxed">
                  <FileText className="h-3 w-3 mt-0.5 text-text-muted shrink-0" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
