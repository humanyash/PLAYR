import { Link } from "react-router-dom";
import { Activity, Filter, Search } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import { useDemo } from "@/components/shell/DemoContext";
import { DEALS, type DealStage } from "@/lib/mockData";

const STAGE_TONE: Record<DealStage, string> = {
  Live: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  Paid: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  Revision: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  Review: "border-coral-500/30 bg-coral-500/10 text-coral-400",
  Matching: "border-violet-500/30 bg-violet-500/10 text-violet-400",
  Contracted: "border-white/15 bg-white/10 text-text-primary",
  Recording: "border-violet-500/30 bg-violet-500/10 text-violet-400",
};

// Drives the per-row accent bar + background tint + status micro-copy.
const STAGE_META: Record<
  DealStage,
  { accent: string; tint: string; note: string; pulse: boolean }
> = {
  Live: { accent: "#34d399", tint: "rgba(16,185,129,0.06)", note: "Campaign running", pulse: true },
  Paid: { accent: "#34d399", tint: "rgba(16,185,129,0.04)", note: "Payout cleared", pulse: false },
  Revision: { accent: "#f59e0b", tint: "rgba(245,158,11,0.08)", note: "Action needed · revisions requested", pulse: true },
  Review: { accent: "#f97316", tint: "rgba(249,115,22,0.07)", note: "Awaiting compliance review", pulse: true },
  Matching: { accent: "#a78bfa", tint: "rgba(167,139,250,0.06)", note: "Matching athletes…", pulse: true },
  Contracted: { accent: "rgba(168,161,199,0.55)", tint: "transparent", note: "Contracted · awaiting kickoff", pulse: false },
  Recording: { accent: "#a78bfa", tint: "rgba(167,139,250,0.06)", note: "Recording in Player Studio", pulse: true },
};

export default function UniversityDeals() {
  const { demo } = useDemo();
  const rows = demo ? DEALS : [];

  return (
    <div className="max-w-[1200px] mx-auto">
      <PageHeader
        eyebrow={<>Deals</>}
        title={
          <>
            Every <span className="font-serif italic gradient-text">deal</span>, in one ledger
          </>
        }
        description="The public record of every NIL transaction involving a Buffaloes athlete — auditable, timestamped."
      />

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[12px] text-text-secondary min-w-[220px]">
          <Search className="h-3.5 w-3.5 text-text-muted" />
          <input placeholder="Search deals" className="flex-1 bg-transparent outline-none placeholder:text-text-muted" />
        </div>
        {["All", "Live", "Matching", "Revision", "Paid"].map((f, i) => (
          <button
            key={f}
            type="button"
            className={`rounded-full border px-3 py-1.5 text-[11.5px] transition-colors ${
              i === 0
                ? "border-violet-500/40 bg-violet-500/10 text-text-primary"
                : "border-white/10 bg-white/[0.02] text-text-secondary hover:text-text-primary hover:bg-white/[0.04]"
            }`}
          >
            {f}
          </button>
        ))}
        <button className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11.5px] text-text-secondary hover:text-text-primary">
          <Filter className="h-3 w-3" /> Filters
        </button>
      </div>

      <div className="mt-5 rounded-2xl border border-white/5 bg-ink-800/40 overflow-hidden">
        <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_auto] px-5 py-3 text-[10.5px] uppercase tracking-[0.15em] text-text-muted border-b border-white/5">
          <div>Athlete · Deal</div>
          <div>Brand</div>
          <div>Amount</div>
          <div>Stage</div>
          <div className="w-8" />
        </div>
        {rows.length === 0 ? (
          <EmptyState icon={<Activity className="h-5 w-5" />} title="No deals yet" />
        ) : (
          rows.map((d) => {
            const meta = STAGE_META[d.stage];
            return (
              <Link
                key={d.id}
                to={`/university/roster/${d.athleteInitials.toLowerCase()}`}
                className="relative grid grid-cols-[1.2fr_1fr_1fr_1fr_auto] items-center px-5 py-3.5 border-b border-white/5 last:border-b-0 hover:bg-white/[0.05] transition-colors"
                style={{
                  background: meta.tint,
                  boxShadow: `inset 3px 0 0 ${meta.accent}`,
                }}
              >
                <div className="min-w-0 pl-1">
                  <div className="text-[12.5px] text-text-primary truncate">{d.athleteName}</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-text-muted">
                    <span
                      className={`h-1.5 w-1.5 rounded-full shrink-0 ${meta.pulse ? "animate-pulse" : ""}`}
                      style={{ background: meta.accent }}
                    />
                    <span className="truncate">{meta.note}</span>
                  </div>
                  <div className="text-[10.5px] text-text-muted truncate mt-0.5">{d.title}</div>
                </div>
                <div className="flex items-center gap-1.5 text-[11.5px] text-text-secondary">
                  <BrandLogo logo={d.brand} height={12} mono={!!d.brand.needsInvert} />
                  <span>{d.brand.shortName}</span>
                </div>
                <div className="text-[12px] font-mono text-text-primary">{d.amountFormatted}</div>
                <div>
                  <span className={`rounded-full border px-2 py-0.5 text-[10.5px] ${STAGE_TONE[d.stage]}`}>
                    {d.stage}
                  </span>
                </div>
                <span className="text-[11.5px] text-coral-400 hover:text-coral-300">Open →</span>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
