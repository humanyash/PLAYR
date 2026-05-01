import { ArrowUpRight, CreditCard, Download, FileText } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { useDemo } from "@/components/shell/DemoContext";

const PAYOUTS = [
  { id: "p1", to: "Marcus Jenkins", uni: LOGOS.colorado, amount: "$1,800", status: "Paid", tone: "emerald", when: "Apr 22" },
  { id: "p2", to: "Kai Williams", uni: LOGOS.colorado, amount: "$1,600", status: "Pending", tone: "amber", when: "Apr 25" },
  { id: "p3", to: "Priya Shah", uni: LOGOS.asu, amount: "$1,400", status: "In escrow", tone: "violet", when: "Apr 26" },
  { id: "p4", to: "Jules Carter", uni: LOGOS.colorado, amount: "$2,000", status: "Paid", tone: "emerald", when: "Apr 18" },
];

export default function SponsorPayments() {
  const { demo } = useDemo();
  const rows = demo ? PAYOUTS : [];

  return (
    <div className="max-w-[1100px] mx-auto">
      <PageHeader
        eyebrow={<>Payments</>}
        title={
          <>
            Spend, <span className="font-serif italic gradient-text">escrow</span>, and payouts
          </>
        }
        description="Money only moves when the work ships and the university approves. Clean records, no surprises."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[12px] text-text-secondary hover:text-text-primary">
            <Download className="h-3 w-3" /> Export CSV
          </button>
        }
      />

      <div className="mt-8 grid gap-3 md:grid-cols-4">
        {[
          { l: "Budget this quarter", v: demo ? "$15,000" : "$0" },
          { l: "Spent", v: demo ? "$8,420" : "$0" },
          { l: "In escrow", v: demo ? "$1,400" : "$0" },
          { l: "Remaining", v: demo ? "$5,180" : "$0" },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl border border-white/5 bg-ink-800/40 p-4">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">{s.l}</div>
            <div className="mt-1.5 text-[22px] font-semibold text-text-primary">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Billing</div>
            <div className="mt-0.5 flex items-center gap-2 text-[13px] text-text-primary">
              <CreditCard className="h-4 w-4 text-text-muted" /> Nike Treasury · ACH ···· 4821
            </div>
          </div>
          <button className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11.5px] text-text-secondary hover:text-text-primary">
            Manage
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl overflow-hidden">
        <div className="grid grid-cols-[1fr_1fr_1fr_1fr_auto] px-5 py-3 text-[10.5px] uppercase tracking-[0.15em] text-text-muted border-b border-white/5">
          <div>Athlete</div>
          <div>University</div>
          <div>Amount</div>
          <div>Status</div>
          <div className="w-8" />
        </div>
        {rows.length === 0 ? (
          <EmptyState icon={<FileText className="h-5 w-5" />} title="No payouts yet" />
        ) : (
          rows.map((p) => (
            <div
              key={p.id}
              className="grid grid-cols-[1fr_1fr_1fr_1fr_auto] items-center px-5 py-3.5 border-b border-white/5 last:border-b-0 hover:bg-white/[0.03] transition-colors"
            >
              <div className="text-[12.5px] text-text-primary">{p.to}</div>
              <div className="flex items-center gap-1.5 text-[11.5px] text-text-secondary">
                <BrandLogo logo={p.uni} height={12} mono={false} />
                <span>{p.uni.shortName}</span>
              </div>
              <div className="text-[12.5px] text-text-primary font-mono">{p.amount}</div>
              <div>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10.5px] ${
                    p.tone === "emerald"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                      : p.tone === "amber"
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                      : "border-violet-500/30 bg-violet-500/10 text-violet-400"
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <button className="text-text-muted hover:text-text-primary">
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
