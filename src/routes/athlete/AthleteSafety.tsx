import { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";

interface Toggle {
  id: string;
  label: string;
  desc: string;
  on: boolean;
}

const DEFAULTS: Toggle[] = [
  { id: "pause", label: "Pause all deals", desc: "Freeze all new offers and in-flight work (existing contracts still honored).", on: false },
  { id: "gambling", label: "Block gambling & betting brands", desc: "Refuse offers from sports-betting, casino, or fantasy-sports brands.", on: true },
  { id: "alcohol", label: "Block alcohol brands", desc: "Decline offers from alcohol advertisers.", on: true },
  { id: "disclosure", label: "Auto-apply #ad disclosure", desc: "Every caption + subtitle track gets FTC-compliant disclosure baked in.", on: true },
  { id: "public", label: "Show my card to brands", desc: "When off, you'll only appear to brands your university explicitly invites.", on: true },
];

export default function AthleteSafety() {
  const [toggles, setToggles] = useState(DEFAULTS);

  return (
    <div className="max-w-[900px] mx-auto">
      <PageHeader
        eyebrow={<>Safety & disclosures</>}
        title={
          <>
            Your <span className="font-serif italic gradient-text">guardrails</span>
          </>
        }
        description="Every toggle here is a hard rule. PLAYR and Colorado compliance both honor them — no exceptions."
      />

      <div className="mt-8 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.04] p-5 flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-emerald-400 mt-0.5" />
        <div>
          <div className="text-[13px] text-text-primary">You're covered.</div>
          <div className="mt-0.5 text-[11.5px] text-text-muted">
            Disclosures on, dangerous sectors blocked, academic calendar respected. Last reviewed
            with Colorado compliance on Apr 18, 2026.
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-white/5 bg-ink-800/40 overflow-hidden">
        {toggles.map((t) => (
          <div
            key={t.id}
            className="flex items-start gap-4 px-5 py-4 border-b border-white/5 last:border-b-0"
          >
            <div className="flex-1">
              <div className="text-[13px] text-text-primary">{t.label}</div>
              <div className="mt-0.5 text-[11.5px] text-text-muted leading-relaxed">{t.desc}</div>
            </div>
            <button
              type="button"
              aria-pressed={t.on}
              onClick={() => setToggles((ts) => ts.map((x) => (x.id === t.id ? { ...x, on: !x.on } : x)))}
              className={`relative inline-flex h-5 w-9 rounded-full items-center transition-colors ${
                t.on ? "bg-gradient-brand" : "bg-white/10"
              }`}
            >
              <span
                className="inline-block h-4 w-4 rounded-full bg-white transition-transform"
                style={{ transform: `translateX(${t.on ? 20 : 2}px)` }}
              />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-white/5 bg-ink-800/40 p-5">
        <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Privacy</div>
        <div className="mt-3 space-y-2 text-[12px]">
          {[
            ["PLAYR can email me about new opportunities", true],
            ["Colorado can share my score with trusted brand partners", true],
            ["Share audience analytics anonymized with brands", false],
          ].map(([l, v], i) => (
            <div key={i} className="flex items-center gap-2 justify-between">
              <span className="text-text-secondary">{l as string}</span>
              {v ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px]">
                  <CheckCircle2 className="h-3 w-3" /> Allow
                </span>
              ) : (
                <span className="text-[11px] text-text-muted">Off</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
