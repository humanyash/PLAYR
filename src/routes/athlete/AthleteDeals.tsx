import { Link } from "react-router-dom";
import { Calendar, ClipboardList, Video } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import { useDemo } from "@/components/shell/DemoContext";
import { DEALS } from "@/lib/mockData";

export default function AthleteDeals() {
  const { demo } = useDemo();
  const rows = demo
    ? DEALS.filter((d) => d.athleteInitials === "MJ" || d.athleteInitials === "JL")
    : [];

  return (
    <div className="max-w-[1000px] mx-auto">
      <PageHeader
        eyebrow={<>Active deals</>}
        title={
          <>
            Your <span className="font-serif italic gradient-text">in-flight</span> work
          </>
        }
        description="Accepted deals live here until content ships and payment clears."
      />

      {rows.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/5 bg-ink-800/40 p-8">
          <EmptyState icon={<Calendar className="h-5 w-5" />} title="No active deals" />
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {rows.map((d) => (
            <div key={d.id} className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
                  <BrandLogo logo={d.brand} height={14} mono={!!d.brand.needsInvert} />
                  <span className="text-text-muted text-[11px]">×</span>
                  <BrandLogo logo={d.university} height={14} mono={!!d.university.needsInvert} />
                </div>
                <div>
                  <div className="text-[14px] text-text-primary">{d.title}</div>
                  <div className="text-[11px] text-text-muted">
                    {d.brand.shortName} × {d.university.shortName}
                  </div>
                </div>
                <div className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-coral-500/30 bg-coral-500/10 px-2.5 py-0.5 text-[10.5px] text-coral-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral-500 animate-pulse" />
                  {d.stage}
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[10.5px] text-text-muted">
                  <span>Progress</span>
                  <span className="font-mono">{d.progress}%</span>
                </div>
                <div className="mt-1.5 relative h-1.5 rounded-full bg-white/10">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-brand"
                    style={{ width: `${d.progress}%` }}
                  />
                </div>
                <div className="mt-1.5 flex justify-between text-[10px] text-text-muted">
                  <span>Brief</span>
                  <span>Record</span>
                  <span>Review</span>
                  <span>Payment</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] text-text-muted">
                <span>
                  {d.amountFormatted} · Due {d.dueShort}
                </span>
                {d.stage === "Recording" || d.stage === "Revision" ? (
                  <Link
                    to="/athlete/studio"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-1.5 text-[11.5px] font-medium text-white"
                  >
                    <Video className="h-3 w-3" />
                    Continue in Studio
                  </Link>
                ) : (
                  <Link
                    to={`/athlete/deals/${d.id}/brief`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-1.5 text-[11.5px] font-medium text-white"
                  >
                    <ClipboardList className="h-3 w-3" />
                    View brief
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
