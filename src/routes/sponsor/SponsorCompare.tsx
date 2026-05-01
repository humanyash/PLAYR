import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Scale, X } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import { useShortlist } from "@/components/shell/ShortlistContext";
import AthleteCard3D from "@/components/landing/AthleteCard3D";
import { ATHLETES_BY_ID, type AthleteData } from "@/lib/athletes";

interface Row {
  label: string;
  accessor: (a: AthleteData) => string;
  hint?: string;
  numeric?: boolean;
}

const ROWS: Row[] = [
  { label: "University", accessor: (a) => a.university.replace("_", " ") },
  { label: "Position", accessor: (a) => `${a.position} (${a.positionShort})` },
  { label: "Class", accessor: (a) => a.year },
  { label: "Overall score", accessor: (a) => String(a.overall), numeric: true },
  { label: "Rate", accessor: (a) => `${a.rateLow} – ${a.rateHigh}`, numeric: true },
  { label: "Response", accessor: (a) => a.response },
  { label: "Location", accessor: (a) => a.location },
  { label: "Reach", accessor: (a) => a.audience[0]?.value ?? "—", numeric: true },
  { label: "Avg views", accessor: (a) => a.audience[1]?.value ?? "—", numeric: true },
  { label: "Engagement", accessor: (a) => a.audience[2]?.value ?? "—", numeric: true },
  { label: "Best for", accessor: (a) => a.bestFor.slice(0, 3).join(", ") },
];

export default function SponsorCompare() {
  const [searchParams, setSearchParams] = useSearchParams();
  const shortlist = useShortlist();

  const idsParam = searchParams.get("ids") ?? "";
  const ids = useMemo(() => {
    const fromUrl = idsParam.split(",").map((s) => s.trim()).filter(Boolean);
    return fromUrl.length > 0 ? fromUrl : shortlist.ids;
  }, [idsParam, shortlist.ids]);

  const athletes = useMemo(
    () =>
      ids
        .slice(0, 3)
        .map((id) => ATHLETES_BY_ID[id])
        .filter((a): a is AthleteData => !!a),
    [ids],
  );

  const removeFromCompare = (id: string) => {
    const next = athletes.filter((a) => a.id !== id).map((a) => a.id);
    shortlist.remove(id);
    if (next.length > 0) {
      setSearchParams({ ids: next.join(",") });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-7">
      <PageHeader
        eyebrow={
          <>
            <Scale className="h-3.5 w-3.5" />
            Compare
          </>
        }
        title={`Compare ${athletes.length || "—"} athlete${athletes.length === 1 ? "" : "s"}`}
        description="Stack up to three shortlisted athletes side-by-side. Numbers are pulled from their cards — no spreadsheets required."
        actions={
          <Link
            to="/sponsor/discover"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11.5px] text-text-secondary hover:text-text-primary hover:border-white/25 transition-colors"
          >
            <ArrowLeft className="h-3 w-3" />
            Back to Discover
          </Link>
        }
      />

      {athletes.length === 0 ? (
        <EmptyState
          icon={<Scale className="h-5 w-5" />}
          title="Nothing to compare yet"
          description="Shortlist athletes from Discover or Roster and they'll line up here."
          action={
            <Link
              to="/sponsor/discover"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow"
            >
              Open Discover
            </Link>
          }
        />
      ) : (
        <>
          <div
            className={`grid gap-8 justify-items-center ${
              athletes.length === 1
                ? "grid-cols-1 max-w-[320px] mx-auto"
                : athletes.length === 2
                  ? "sm:grid-cols-2 max-w-[720px] mx-auto"
                  : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {athletes.map((a) => (
              <div key={a.id} className="relative">
                <AthleteCard3D university={a.university} athlete={a} hideToggle />
                <button
                  type="button"
                  onClick={() => removeFromCompare(a.id)}
                  aria-label={`Remove ${a.name}`}
                  className="absolute -top-3 -right-3 z-20 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-ink-950/80 text-text-secondary hover:text-text-primary hover:bg-ink-950 backdrop-blur-xl transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl overflow-hidden">
            <div
              className="grid border-b border-white/5 px-5 py-3"
              style={{
                gridTemplateColumns: `160px repeat(${athletes.length}, minmax(0, 1fr))`,
              }}
            >
              <div className="text-[10.5px] uppercase tracking-[0.18em] text-text-muted">
                Stats
              </div>
              {athletes.map((a) => (
                <div
                  key={a.id}
                  className="text-[12.5px] font-semibold text-text-primary truncate"
                >
                  {a.name}
                </div>
              ))}
            </div>

            <div>
              {ROWS.map((row, i) => (
                <div
                  key={row.label}
                  className={`grid px-5 py-3 ${i % 2 === 0 ? "bg-white/[0.015]" : ""}`}
                  style={{
                    gridTemplateColumns: `160px repeat(${athletes.length}, minmax(0, 1fr))`,
                  }}
                >
                  <div className="text-[11.5px] text-text-muted self-center">{row.label}</div>
                  {athletes.map((a) => (
                    <div
                      key={a.id}
                      className={`text-[12.5px] text-text-primary self-center truncate ${
                        row.numeric ? "font-mono tabular-nums" : ""
                      }`}
                    >
                      {row.accessor(a)}
                    </div>
                  ))}
                </div>
              ))}
              <div
                className="grid px-5 py-3 bg-white/[0.015]"
                style={{
                  gridTemplateColumns: `160px repeat(${athletes.length}, minmax(0, 1fr))`,
                }}
              >
                <div className="text-[11.5px] text-text-muted self-center">Attributes</div>
                {athletes.map((a) => (
                  <div key={a.id} className="flex items-center gap-2">
                    {a.attributes.map((attr) => (
                      <div key={attr.label} className="flex flex-col items-center">
                        <div className="text-[12px] font-semibold text-text-primary font-mono tabular-nums">
                          {attr.value}
                        </div>
                        <div className="text-[9px] uppercase tracking-[0.15em] text-text-muted">
                          {attr.label}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </>
      )}
    </div>
  );
}
