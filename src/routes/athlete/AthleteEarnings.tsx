import { Download, Wallet } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { useDemo } from "@/components/shell/DemoContext";

const PAYOUTS = [
  { b: LOGOS.nike, t: "Game day fit check", amt: "$1,200", date: "Apr 14", status: "Paid" },
  { b: LOGOS.adidas, t: "Training camp vlog", amt: "$1,800", date: "Mar 22", status: "Paid" },
  { b: LOGOS.puma, t: "Fit check short", amt: "$850", date: "Mar 3", status: "Paid" },
  { b: LOGOS.nike, t: "Pregame ritual", amt: "$600", date: "Feb 12", status: "Paid" },
];

export default function AthleteEarnings() {
  const { demo } = useDemo();
  const rows = demo ? PAYOUTS : [];

  return (
    <div className="max-w-[1000px] mx-auto">
      <PageHeader
        eyebrow={<>Earnings</>}
        title={
          <>
            Every dollar <span className="font-serif italic gradient-text">tracked</span>
          </>
        }
        description="Full record of what you've earned, with timestamps, brand details, and 1099-ready exports."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-secondary hover:text-text-primary">
            <Download className="h-3 w-3" /> Tax export
          </button>
        }
      />

      <div className="mt-8 grid gap-3 md:grid-cols-4">
        {[
          { l: "YTD", v: demo ? "$4,450" : "$0" },
          { l: "This month", v: demo ? "$1,200" : "$0" },
          { l: "Pending", v: demo ? "$1,800" : "$0" },
          { l: "Avg deal", v: demo ? "$1,113" : "$0" },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl border border-white/5 bg-ink-800/40 p-4">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">{s.l}</div>
            <div className="mt-1.5 text-[22px] font-semibold text-text-primary">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-white/5 bg-ink-800/40 overflow-hidden">
        <div className="grid grid-cols-[1fr_1fr_1fr_1fr] px-5 py-3 text-[10.5px] uppercase tracking-[0.15em] text-text-muted border-b border-white/5">
          <div>Brand</div>
          <div>Deal</div>
          <div>Date</div>
          <div className="text-right">Amount</div>
        </div>
        {rows.length === 0 ? (
          <EmptyState icon={<Wallet className="h-5 w-5" />} title="No earnings yet" />
        ) : (
          rows.map((p, i) => (
            <div
              key={i}
              className="grid grid-cols-[1fr_1fr_1fr_1fr] items-center px-5 py-3 border-b border-white/5 last:border-b-0 hover:bg-white/[0.03] transition-colors"
            >
              <div className="flex items-center gap-1.5 text-[11.5px] text-text-secondary">
                <BrandLogo logo={p.b} height={12} mono={!!p.b.needsInvert} /> {p.b.shortName}
              </div>
              <div className="text-[12px] text-text-primary truncate">{p.t}</div>
              <div className="text-[11.5px] text-text-muted font-mono">{p.date}</div>
              <div className="text-[12.5px] font-medium gradient-text text-right">{p.amt}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
