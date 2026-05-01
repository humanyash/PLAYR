import { CheckCircle2, FileCheck } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { useDemo } from "@/components/shell/DemoContext";

const QUEUE = [
  { id: "q1", kind: "Brief", who: "Nike × CU Football", due: "1h", detail: "First pair story · 30–60s vertical" },
  { id: "q2", kind: "Content", who: "Marcus Jenkins", due: "4h", detail: "1:04 video ready for compliance" },
  { id: "q3", kind: "Rate counter", who: "Kai Williams", due: "1d", detail: "Adidas counter from $1,200 → $1,600" },
  { id: "q4", kind: "Brief", who: "Puma × CU Soccer", due: "2d", detail: "Squad warmup routine · 45s" },
  { id: "q5", kind: "Amendment", who: "Jordan Lee", due: "3d", detail: "Change of venue from home game to practice facility" },
];

export default function UniversityApprovals() {
  const { demo } = useDemo();
  const rows = demo ? QUEUE : [];

  return (
    <div className="max-w-[1100px] mx-auto">
      <PageHeader
        eyebrow={<>Approvals</>}
        title={
          <>
            Your <span className="font-serif italic gradient-text">compliance queue</span>
          </>
        }
        description="Briefs, content, rate counters, and amendments waiting on a call from your office."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-secondary hover:text-text-primary">
            Export decision log
          </button>
        }
      />

      <div className="mt-6 rounded-2xl border border-white/5 bg-ink-800/40 overflow-hidden">
        <div className="grid grid-cols-[1fr_1.6fr_2fr_0.8fr_auto] px-5 py-3 text-[10.5px] uppercase tracking-[0.15em] text-text-muted border-b border-white/5">
          <div>Type</div>
          <div>Subject</div>
          <div>Detail</div>
          <div>Due</div>
          <div className="w-40" />
        </div>
        {rows.length === 0 ? (
          <EmptyState icon={<FileCheck className="h-5 w-5" />} title="Inbox zero" />
        ) : (
          rows.map((q) => (
            <div
              key={q.id}
              className="grid grid-cols-[1fr_1.6fr_2fr_0.8fr_auto] items-center px-5 py-3 border-b border-white/5 last:border-b-0 hover:bg-white/[0.03] transition-colors"
            >
              <div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10.5px] text-text-secondary">
                  {q.kind}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[12.5px] text-text-primary truncate">
                {q.who.includes("Nike") && <BrandLogo logo={LOGOS.nike} height={11} mono />}
                {q.who.includes("Puma") && <BrandLogo logo={LOGOS.puma} height={11} mono={false} />}
                <span className="truncate">{q.who}</span>
              </div>
              <div className="text-[11.5px] text-text-muted truncate">{q.detail}</div>
              <div className="text-[11px] font-mono text-text-secondary">{q.due}</div>
              <div className="flex items-center gap-1.5 justify-end">
                <button className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11px] text-text-secondary hover:text-text-primary">
                  Revise
                </button>
                <button className="rounded-full bg-gradient-brand px-3 py-1.5 text-[11px] text-white inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> Approve
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
