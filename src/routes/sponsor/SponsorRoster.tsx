import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Filter, Star, TrendingUp, Users, Zap } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import SearchInput from "@/components/ui/SearchInput";
import { LOGOS, type Logo } from "@/lib/logos";
import { useDemo } from "@/components/shell/DemoContext";
import AthleteCard3D from "@/components/landing/AthleteCard3D";
import AthleteClip from "@/components/ui/AthleteClip";
import { clipsFor } from "@/lib/clips";
import { ATHLETES_BY_ID, type AthleteData } from "@/lib/athletes";
import { DEALS } from "@/lib/mockData";

const ROSTER_IDS = ["mj", "kw", "ps", "tn", "jl", "lv", "rb", "em", "sc"];

const SPONSOR_FOR: Record<string, Logo> = (() => {
  const map: Record<string, Logo> = {};
  DEALS.forEach((d) => {
    if (!map[d.athleteInitials]) map[d.athleteInitials] = d.brand;
  });
  return map;
})();

const ATHLETES = ROSTER_IDS
  .map((id) => ATHLETES_BY_ID[id])
  .filter((a): a is AthleteData => !!a);

export default function SponsorRoster() {
  const { id } = useParams();
  const { demo } = useDemo();
  const [query, setQuery] = useState("");

  if (id) return <AthleteDetail id={id} demo={demo} />;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ATHLETES;
    return ATHLETES.filter((a) =>
      [a.name, a.position, a.positionShort, a.university, a.stat, a.location].some(
        (v) => typeof v === "string" && v.toLowerCase().includes(q),
      ),
    );
  }, [query]);

  return (
    <div className="max-w-[1200px] mx-auto">
      <PageHeader
        eyebrow={<>Nike NIL · Roster</>}
        title={
          <>
            <span className="font-serif italic gradient-text">Athletes</span> ready to work with you
          </>
        }
        description="PLAYR ranks athletes on fit, not just reach. Every score comes with the why."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white">
            <Zap className="h-3.5 w-3.5" /> Find matches
          </button>
        }
      />

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search athletes by name, position, sport"
          className="min-w-[260px]"
        />
        {["All", "Colorado", "ASU", "Football", "Basketball"].map((f, i) => (
          <button
            key={f}
            type="button"
            className={`rounded-full border px-3 py-1.5 text-[11.5px] transition-colors ${
              i === 0
                ? "border-coral-500/40 bg-coral-500/10 text-text-primary"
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

      {!demo ? (
        <div className="mt-6">
          <EmptyState
            icon={<Users className="h-5 w-5" />}
            title="No athletes loaded"
            description="Enable demo data to preview how the live roster populates."
          />
        </div>
      ) : (
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 justify-items-center">
          {filtered.map((a) => (
            <SponsorRosterCard key={a.id} athlete={a} />
          ))}
        </div>
      )}
    </div>
  );
}

function SponsorRosterCard({ athlete }: { athlete: AthleteData }) {
  const navigate = useNavigate();
  const pastDeals = DEALS.filter((d) => d.athleteInitials === athlete.initials);

  return (
    <div className="relative">
      <AthleteCard3D
        university={athlete.university}
        athlete={athlete}
        scale={0.92}
        hideToggle
        rosterInfo={{
          lastSponsor: SPONSOR_FOR[athlete.initials],
          rateTypical: `${athlete.rateLow} – ${athlete.rateHigh}`,
          activeDeals: pastDeals.filter((d) => d.stage !== "Paid").length,
          pastDealsCount: pastDeals.length + athlete.pastDeals.length,
          complianceNote: "NIL disclosure current · NCAA eligibility OK",
          primaryLabel: "Open record",
          onPrimaryAction: () => navigate(`/sponsor/roster/${athlete.id}`),
          secondaryAction: {
            label: "Invite to campaign",
            onClick: () =>
              navigate("/sponsor/campaigns/new", {
                state: { university: athlete.university },
              }),
          },
        }}
      />
    </div>
  );
}

function AthleteDetail({ id, demo }: { id: string; demo: boolean }) {
  const athlete = (ATHLETES_BY_ID[id] ?? ATHLETES[0]) as AthleteData;
  const uniLogo = LOGOS[athlete.university];

  return (
    <div className="max-w-[1100px] mx-auto">
      <Link
        to="/sponsor/roster"
        className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-primary"
      >
        <ArrowLeft className="h-3 w-3" />
        Roster
      </Link>

      <PageHeader
        eyebrow={
          <>
            {uniLogo && <BrandLogo logo={uniLogo} height={14} mono={!!uniLogo.needsInvert} />}
            <span>{athlete.positionShort} · {athlete.position}</span>
          </>
        }
        title={<>{athlete.name}</>}
        description={demo ? "Score 92 · 40K campus followers · 3 prior Nike collabs" : "Enable demo data to preview a full athlete profile."}
        actions={
          <div className="flex items-center gap-2">
            <button className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[11.5px] text-text-secondary hover:text-text-primary inline-flex items-center gap-1.5">
              <Star className="h-3 w-3" /> Shortlist
            </button>
            <button className="rounded-full bg-gradient-brand px-4 py-2 text-[12px] font-medium text-white shadow-glow-sm">
              Invite to campaign
            </button>
          </div>
        }
      />

      <div className="mt-6 grid lg:grid-cols-[1fr_320px] gap-5">
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Why this athlete</div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {athlete.attributes.map((m) => (
                <div key={m.label} className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
                  <div className="text-[10px] font-mono text-text-muted">{m.label}</div>
                  <div className="text-[16px] font-semibold text-text-primary mt-0.5">{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="flex items-center justify-between">
              <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Recent content</div>
              <span className="text-[10.5px] text-text-muted">Last 30 days</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {clipsFor(athlete.initials, 6).map((c) => (
                <AthleteClip key={c.id} clip={c} variant="thumb" />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Past collaborations</div>
            <div className="mt-3 space-y-1.5">
              {[
                { brand: LOGOS.nike, t: "Game day drop", paid: "$1,600", st: "Paid" },
                { brand: LOGOS.adidas, t: "Cleats heritage", paid: "$1,400", st: "Paid" },
              ].map((p, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                  <BrandLogo logo={p.brand} height={14} mono={!!p.brand.needsInvert} />
                  <div className="flex-1 text-[12px] text-text-primary">{p.t}</div>
                  <div className="text-[11px] text-text-muted">{p.paid}</div>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">{p.st}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Pricing</div>
            <div className="mt-3 text-[24px] font-semibold text-text-primary">{athlete.rateLow}</div>
            <div className="text-[11px] text-text-muted">Typical short vertical</div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-lg border border-white/10 bg-white/[0.02] p-2">
                <div className="text-text-muted">Photo set</div>
                <div className="text-text-primary">$900</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.02] p-2">
                <div className="text-text-muted">Long-form</div>
                <div className="text-text-primary">$2,400</div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Trend</div>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <div className="text-[22px] font-semibold text-text-primary">+34%</div>
                <div className="text-[11px] text-text-muted">Reach this month</div>
              </div>
              <TrendingUp className="h-6 w-6 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
