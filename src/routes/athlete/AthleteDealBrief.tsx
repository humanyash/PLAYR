import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ClipboardList, ShieldCheck, Video } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import BrandLogo from "@/components/ui/BrandLogo";
import { DEALS } from "@/lib/mockData";
import { useDemo } from "@/components/shell/DemoContext";
import EmptyState from "@/components/shell/EmptyState";

/** Dedicated full-page brief for an active deal (linked from Active deals). */
export default function AthleteDealBrief() {
  const { dealId } = useParams();
  const { demo } = useDemo();
  const d = DEALS.find((x) => x.id === dealId);

  if (!demo) {
    return (
      <div className="max-w-[720px] mx-auto">
        <Link to="/athlete/deals" className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-primary">
          <ArrowLeft className="h-3 w-3" /> Deals
        </Link>
        <div className="mt-8 rounded-2xl border border-white/5 bg-ink-800/40 p-8">
          <EmptyState icon={<ClipboardList className="h-5 w-5" />} title="Brief unavailable" description="Enable demo data to load this brief." />
        </div>
      </div>
    );
  }

  if (!d) {
    return (
      <div className="max-w-[720px] mx-auto">
        <Link to="/athlete/deals" className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-primary">
          <ArrowLeft className="h-3 w-3" /> Deals
        </Link>
        <div className="mt-8 rounded-2xl border border-white/5 bg-ink-800/40 p-8">
          <EmptyState icon={<ClipboardList className="h-5 w-5" />} title="Deal not found" description="This brief link is invalid or expired." />
        </div>
      </div>
    );
  }

  const goStudio = d.stage === "Recording" || d.stage === "Revision";

  return (
    <div className="max-w-[720px] mx-auto">
      <Link to="/athlete/deals" className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-primary">
        <ArrowLeft className="h-3 w-3" /> Active deals
      </Link>

      <PageHeader
        eyebrow={
          <>
            <BrandLogo logo={d.brand} height={14} mono={!!d.brand.needsInvert} />
            <span className="text-text-muted">×</span>
            <BrandLogo logo={d.university} height={14} mono={!!d.university.needsInvert} />
          </>
        }
        title={<>{d.title}</>}
        description={`${d.brand.shortName} × ${d.university.shortName} · ${d.amountFormatted} · Due ${d.dueShort}`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {goStudio ? (
              <Link
                to="/athlete/studio"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12px] font-medium text-white shadow-glow-sm"
              >
                <Video className="h-3.5 w-3.5" />
                Open in Studio
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[12px] font-medium text-text-muted">
                <Video className="h-3.5 w-3.5 opacity-60" />
                Studio unlocks when you&apos;re in record
              </span>
            )}
          </div>
        }
      />

      <div className="mt-6 space-y-4">
        <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
          <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
            <ClipboardList className="h-3 w-3" /> Creative brief
          </div>
          <ul className="mt-3 space-y-1.5 text-[12.5px] text-text-secondary leading-relaxed">
            <li>• Deliver vertical video (9:16), 30–60s as specified in your contract.</li>
            <li>• Product visible ≥3s; disclose with on-screen #ad (PLAYR bakes this in on export).</li>
            <li>• Subtitles on; avoid competitor logos in frame.</li>
            <li>• Upload raw + final through Player Studio for compliance review.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.04] p-5 flex gap-3">
          <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
          <div>
            <div className="text-[12px] font-medium text-text-primary">Compliance</div>
            <p className="mt-1 text-[11.5px] text-text-secondary leading-relaxed">
              This brief was approved by {d.university.shortName}. Changes to scope require a new submission.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
