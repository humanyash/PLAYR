import { Link, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  MessageSquare,
  Shield,
} from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { useDemo } from "@/components/shell/DemoContext";

export const FLAGS = [
  {
    id: "f1",
    ath: "Kai Williams",
    brand: LOGOS.adidas,
    reason: "Missed content deadline",
    detail: "2 days past brief deadline — platform is holding escrow.",
    severity: "Medium",
    tone: "amber",
    suggested: "Message Kai directly + offer 48h extension.",
  },
  {
    id: "f2",
    ath: "Priya Shah",
    brand: LOGOS.puma,
    reason: "Revision loop > 3x",
    detail: "Brand requested 4 revisions on same deliverable — review brief clarity.",
    severity: "Low",
    tone: "coral",
    suggested: "Ask brand to consolidate notes before next revision.",
  },
  {
    id: "f3",
    ath: "Riley Brown",
    brand: LOGOS.new_balance,
    reason: "Disclosure missing",
    detail: "#ad tag absent on final cut — auto-hold triggered until resolved.",
    severity: "High",
    tone: "coral",
    suggested: "Require a recut with visible disclosure before it re-enters the queue.",
  },
];

export default function UniversityFlagged() {
  const { id } = useParams();
  const { demo } = useDemo();

  if (id) return <FlagDetail id={id} />;

  const rows = demo ? FLAGS : [];

  return (
    <div className="max-w-[1100px] mx-auto">
      <PageHeader
        eyebrow={<>Flagged</>}
        title={
          <>
            Things that need a <span className="font-serif italic gradient-text">human</span>
          </>
        }
        description="PLAYR blocks the truly non-compliant and suggests interventions for the grey-area cases. You're the last word."
      />

      {rows.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/5 bg-ink-800/40 p-8">
          <EmptyState
            icon={<Shield className="h-5 w-5" />}
            title="Nothing flagged"
            description="When a brief, message, or deal trips one of your rules, it'll show up here."
          />
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {rows.map((f) => (
            <Link
              key={f.id}
              to={`/university/flagged/${f.id}`}
              className={`group block rounded-2xl border p-4 transition-colors ${
                f.tone === "amber"
                  ? "border-amber-500/25 bg-amber-500/[0.04] hover:border-amber-500/45"
                  : "border-coral-500/25 bg-coral-500/[0.04] hover:border-coral-500/45"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`grid h-10 w-10 place-items-center rounded-full ${
                    f.tone === "amber" ? "bg-amber-500/20 text-amber-400" : "bg-coral-500/20 text-coral-400"
                  }`}
                >
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-[13px] text-text-primary">
                    {f.ath} ×
                    <BrandLogo logo={f.brand} height={11} mono={!!f.brand.needsInvert} />
                    <span className="text-text-muted text-[11px]">· {f.reason}</span>
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-text-muted">{f.detail}</div>
                </div>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] ${
                    f.tone === "amber"
                      ? "border-amber-500/40 text-amber-400"
                      : "border-coral-500/40 text-coral-400"
                  }`}
                >
                  {f.severity}
                </span>
                <span className="hidden md:inline text-[11px] text-text-muted group-hover:text-text-primary">
                  Open →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function FlagDetail({ id }: { id: string }) {
  const f = FLAGS.find((x) => x.id === id) ?? FLAGS[0];

  return (
    <div className="max-w-[900px] mx-auto">
      <Link to="/university/flagged" className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-primary">
        <ArrowLeft className="h-3 w-3" />
        Flagged
      </Link>

      <PageHeader
        eyebrow={
          <>
            <AlertTriangle className="h-3 w-3 text-amber-400" />
            {f.reason}
          </>
        }
        title={
          <>
            {f.ath} × <BrandLogo logo={f.brand} height={22} mono={!!f.brand.needsInvert} />
          </>
        }
        description={f.detail}
      />

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Timeline</div>
          <div className="mt-3 space-y-2.5 text-[11.5px]">
            {[
              { i: <CheckCircle2 className="h-3 w-3 text-emerald-400" />, t: "Deal signed", w: "Apr 15" },
              { i: <Clock className="h-3 w-3 text-amber-400" />, t: "Brief deadline", w: "Apr 23" },
              { i: <AlertTriangle className="h-3 w-3 text-amber-400" />, t: "Deadline missed", w: "Apr 25" },
            ].map((x, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="mt-0.5">{x.i}</div>
                <div className="flex-1">
                  <div className="text-text-primary">{x.t}</div>
                  <div className="text-[10.5px] text-text-muted font-mono">{x.w}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Suggested intervention</div>
          <div className="mt-3 rounded-xl border border-coral-500/30 bg-gradient-brand-soft p-3 text-[12px] text-text-primary">
            {f.suggested}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button className="rounded-full bg-gradient-brand px-3 py-2 text-[11.5px] text-white inline-flex items-center justify-center gap-1.5">
              <MessageSquare className="h-3 w-3" /> Message athlete
            </button>
            <button className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-secondary hover:text-text-primary">
              Resolve & dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
