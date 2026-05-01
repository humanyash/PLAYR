import { useState } from "react";
import { Plus, Shield, ToggleLeft } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";

const RULES = [
  {
    id: "r1",
    name: "#ad disclosure required",
    scope: "All deals",
    severity: "block",
    on: true,
    desc: "Any content tied to a paid brand deal must include #ad or equivalent FTC-compliant text.",
  },
  {
    id: "r2",
    name: "No deals during finals week",
    scope: "Academic calendar",
    severity: "block",
    on: true,
    desc: "Auto-pause new deliverables during Dec 10–17 and May 1–8.",
  },
  {
    id: "r3",
    name: "Under $500 auto-approve",
    scope: "Low-risk threshold",
    severity: "allow",
    on: true,
    desc: "Brief + content under $500 skip manual compliance review.",
  },
  {
    id: "r4",
    name: "No gambling partners",
    scope: "Sector",
    severity: "block",
    on: true,
    desc: "Blocks any brand in the sports-betting / casino / daily-fantasy category.",
  },
  {
    id: "r5",
    name: "Rate floor by sport",
    scope: "Athlete protection",
    severity: "warn",
    on: false,
    desc: "Warn when a deal is below benchmark rate for the athlete's sport/pos.",
  },
];

export default function UniversityCompliance() {
  const [rules, setRules] = useState(RULES);

  return (
    <div className="max-w-[1100px] mx-auto">
      <PageHeader
        eyebrow={<>Compliance rules</>}
        title={
          <>
            Policy that <span className="font-serif italic gradient-text">actually runs</span>
          </>
        }
        description="Every rule here enforces itself on every deal, every submission, every payout. Toggle, tune, or version freely."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white shadow-glow-sm">
            <Plus className="h-3.5 w-3.5" /> New rule
          </button>
        }
      />

      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {[
          { l: "Rules active", v: rules.filter((r) => r.on).length },
          { l: "Auto-blocked this month", v: 7 },
          { l: "Warnings served", v: 12 },
        ].map((k) => (
          <div key={k.l} className="rounded-2xl border border-white/5 bg-ink-800/40 p-4">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">{k.l}</div>
            <div className="mt-1.5 text-[22px] font-semibold text-text-primary">{k.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-white/5 bg-ink-800/40 overflow-hidden">
        {rules.map((r) => (
          <div
            key={r.id}
            className="flex items-center gap-4 px-5 py-4 border-b border-white/5 last:border-b-0 hover:bg-white/[0.03] transition-colors"
          >
            <div
              className={`grid h-9 w-9 place-items-center rounded-full ${
                r.severity === "block"
                  ? "bg-coral-500/15 text-coral-400"
                  : r.severity === "warn"
                  ? "bg-amber-500/15 text-amber-400"
                  : "bg-emerald-500/15 text-emerald-400"
              }`}
            >
              <Shield className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <div className="text-[13px] text-text-primary">{r.name}</div>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] text-text-muted">
                  {r.scope}
                </span>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] ${
                    r.severity === "block"
                      ? "border-coral-500/30 text-coral-400"
                      : r.severity === "warn"
                      ? "border-amber-500/30 text-amber-400"
                      : "border-emerald-500/30 text-emerald-400"
                  }`}
                >
                  {r.severity}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] text-text-muted">{r.desc}</div>
            </div>
            <button
              type="button"
              aria-pressed={r.on}
              onClick={() => setRules((rs) => rs.map((x) => (x.id === r.id ? { ...x, on: !x.on } : x)))}
              className={`relative inline-flex h-5 w-9 rounded-full items-center transition-colors ${
                r.on ? "bg-gradient-brand" : "bg-white/10"
              }`}
            >
              <span
                className="inline-block h-4 w-4 rounded-full bg-white transition-transform"
                style={{ transform: `translateX(${r.on ? 20 : 2}px)` }}
              />
            </button>
          </div>
        ))}
      </div>

      <button className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/15 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-secondary hover:text-text-primary">
        <ToggleLeft className="h-3 w-3" /> Import rule templates
      </button>
    </div>
  );
}
