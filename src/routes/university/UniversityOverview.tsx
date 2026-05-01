import { Link } from "react-router-dom";
import { Activity, AlertTriangle, Shield, TrendingUp, Users } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import { ZeroStateCard } from "@/components/shell/ShellLayout";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { ATHLETES_BY_ID } from "@/lib/athletes";
import { useDemo } from "@/components/shell/DemoContext";

export default function UniversityOverview() {
  const { demo } = useDemo();

  return (
    <div className="max-w-[1200px] mx-auto">
      <PageHeader
        eyebrow={
          <>
            <BrandLogo logo={LOGOS.colorado} height={16} mono={false} />
            University of Colorado Boulder · NIL
          </>
        }
        title={
          <>
            NIL <span className="font-serif italic gradient-text">Command Center</span>
          </>
        }
        description={
          demo
            ? "Real-time view of every Buffaloes NIL deal. 2 flagged for your attention today."
            : "Once athletes and sponsors start transacting, this will be your live oversight layer."
        }
        actions={
          <Link
            to="/university/approvals"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white shadow-glow-sm"
          >
            Review queue
          </Link>
        }
      />

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {[
          { label: "Active deals", val: demo ? "37" : "0", trend: demo ? "+4 this week" : "", to: "/university/deals" },
          { label: "Flagged", val: demo ? "2" : "0", trend: demo ? "-1 since yesterday" : "", to: "/university/flagged" },
          { label: "Compliance rate", val: demo ? "98%" : "—", trend: demo ? "+0.3% WoW" : "", to: "/university/compliance" },
          { label: "Avg approval", val: demo ? "24h" : "—", trend: demo ? "industry: 4d" : "", to: "/university/approvals" },
        ].map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="group rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5 hover:border-white/15 hover:bg-ink-800/60 transition-colors"
          >
            <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted">{s.label}</div>
            <div className="mt-2 text-[28px] font-semibold tracking-tight text-text-primary">{s.val}</div>
            <div className="text-[11px] text-text-muted mt-1">{s.trend || "—"}</div>
          </Link>
        ))}
      </div>

      <ZeroStateCard
        title="Flagged deals"
        description={demo ? "Needs your attention." : "Flagged deals will appear here when rules trip."}
        demo={demo}
        className="mt-6"
      >
        {demo ? (
          <div className="space-y-2">
            {[
              { id: "f1", a: "Kai Williams", b: LOGOS.adidas, r: "Missed content deadline", sev: "Medium" },
              { id: "f2", a: "Priya Shah", b: LOGOS.puma, r: "Revision loop > 3x", sev: "Low" },
            ].map((d) => (
              <Link
                key={d.id}
                to={`/university/flagged/${d.id}`}
                className="group flex items-center gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 px-3 py-2.5 hover:border-amber-500/40 transition-colors"
              >
                <div className="grid h-9 w-9 place-items-center rounded-full bg-amber-500/20">
                  <AlertTriangle className="h-4 w-4 text-amber-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-[13px] text-text-primary">
                    {d.a} ×
                    <BrandLogo logo={d.b} height={11} mono />
                  </div>
                  <div className="text-[11px] text-text-muted">{d.r}</div>
                </div>
                <div className="text-[10px] text-amber-400">{d.sev}</div>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-text-secondary group-hover:text-text-primary">
                  Intervene
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Shield className="h-5 w-5" />}
            title="No flagged deals"
            description="Everything's clean — or the platform is waiting for data."
          />
        )}
      </ZeroStateCard>

      <div className="mt-6 grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <ZeroStateCard
          title="Deal health across roster"
          description={demo ? "Your 5 most active athletes." : "Athlete deal health will show here."}
          demo={demo}
        >
          {demo ? (
            <div className="space-y-1.5">
              {[
                { id: "mj", s: "WR · Football", b: LOGOS.nike, h: 94 },
                { id: "kw", s: "RB · Football", b: LOGOS.adidas, h: 62 },
                { id: "tn", s: "MID · Soccer", b: LOGOS.new_balance, h: 81 },
                { id: "jl", s: "PG · Basketball", b: LOGOS.puma, h: 88 },
              ].map((row) => {
                const a = ATHLETES_BY_ID[row.id];
                if (!a) return null;
                return (
                  <Link
                    key={row.id}
                    to={`/university/roster/${row.id}`}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/5 transition-colors"
                  >
                    <div className="relative h-8 w-8 rounded-full p-[1.5px] bg-gradient-brand overflow-hidden shrink-0">
                      <div className="h-full w-full rounded-full overflow-hidden bg-ink-900 grid place-items-center">
                        {a.photo ? (
                          <img
                            src={a.photo}
                            alt={a.name}
                            className="h-full w-full rounded-full object-cover"
                          />
                        ) : (
                          <span className="text-[10px] font-semibold">{a.initials}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[12.5px] text-text-primary truncate">{a.name}</div>
                      <div className="text-[10.5px] text-text-muted">{row.s}</div>
                    </div>
                    <BrandLogo logo={row.b} height={14} mono={!!row.b.needsInvert} />
                    <div className="flex items-center gap-2">
                      <div className="relative h-1 w-20 rounded-full bg-white/10">
                        <div
                          className={`absolute inset-y-0 left-0 rounded-full ${
                            row.h >= 85 ? "bg-emerald-400" : row.h >= 70 ? "bg-gradient-brand" : "bg-amber-400"
                          }`}
                          style={{ width: `${row.h}%` }}
                        />
                      </div>
                      <span className="text-[10.5px] text-text-muted w-6 text-right font-mono">{row.h}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState icon={<Users className="h-5 w-5" />} title="Import your roster to begin" />
          )}
        </ZeroStateCard>

        <ZeroStateCard
          title="Predictive insights"
          description={demo ? "Risks we see before they happen." : "AI predictions will show here."}
          demo={demo}
        >
          {demo ? (
            <div className="space-y-2.5">
              <div className="rounded-xl border border-coral-500/20 bg-coral-500/10 p-3">
                <div className="flex items-center gap-2 text-[11.5px] text-text-primary">
                  <TrendingUp className="h-3.5 w-3.5 text-coral-500" />
                  Kai W. at risk of missing deadline
                </div>
                <div className="mt-1 text-[10.5px] text-text-muted">
                  3 unread sponsor messages · suggest rescheduling
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <div className="flex items-center gap-2 text-[11.5px] text-text-primary">
                  <Shield className="h-3.5 w-3.5 text-emerald-400" />
                  Compliance: 98% this month
                </div>
                <div className="mt-1 text-[10.5px] text-text-muted">
                  Best in the conference this cycle.
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <div className="flex items-center gap-2 text-[11.5px] text-text-primary">
                  <Activity className="h-3.5 w-3.5 text-coral-500" />
                  Opportunity surge: apparel
                </div>
                <div className="mt-1 text-[10.5px] text-text-muted">
                  Nike & adidas boosting budget on Buffaloes WRs — consider pushing 4 matches.
                </div>
              </div>
            </div>
          ) : (
            <EmptyState icon={<TrendingUp className="h-5 w-5" />} title="No insights yet" />
          )}
        </ZeroStateCard>
      </div>
    </div>
  );
}
