import { Link, useNavigate, useParams } from "react-router-dom";
import { useMemo, useState } from "react";
import { ArrowLeft, Filter, Plus, Users } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import SearchInput from "@/components/ui/SearchInput";
import { LOGOS, type Logo } from "@/lib/logos";
import { useDemo } from "@/components/shell/DemoContext";
import AthleteCard3D from "@/components/landing/AthleteCard3D";
import { ATHLETES_BY_ID, type AthleteData } from "@/lib/athletes";
import { DEALS } from "@/lib/mockData";

const ROSTER_IDS = ["mj", "kw", "ps", "jl", "tn", "lv", "rb", "em"];

const META: Record<string, { deals: number; health: number; risk: "low" | "medium" }> = {
  mj: { deals: 5, health: 94, risk: "low" },
  kw: { deals: 3, health: 62, risk: "medium" },
  ps: { deals: 4, health: 81, risk: "low" },
  jl: { deals: 6, health: 88, risk: "low" },
  tn: { deals: 2, health: 92, risk: "low" },
  lv: { deals: 3, health: 85, risk: "low" },
  rb: { deals: 2, health: 76, risk: "low" },
  em: { deals: 1, health: 80, risk: "low" },
};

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

export default function UniversityRoster() {
  const { id } = useParams();
  const { demo } = useDemo();
  const [query, setQuery] = useState("");

  if (id) return <AthleteRecord id={id} demo={demo} />;

  const rows = useMemo(() => {
    const base = demo ? ATHLETES : [];
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter((a) =>
      [a.name, a.position, a.positionShort, a.university, a.stat, a.location].some(
        (v) => typeof v === "string" && v.toLowerCase().includes(q),
      ),
    );
  }, [demo, query]);

  return (
    <div className="max-w-[1200px] mx-auto">
      <PageHeader
        eyebrow={<>Roster</>}
        title={
          <>
            Buffaloes <span className="font-serif italic gradient-text">athletes</span>
          </>
        }
        description="Every athlete in the NIL program with eligibility, deal health, and compliance markers."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white shadow-glow-sm">
            <Plus className="h-3.5 w-3.5" /> Invite athlete
          </button>
        }
      />

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search athletes by name, sport, position…"
          className="min-w-[260px]"
        />
        {["All", "Football", "Basketball", "Soccer", "Softball"].map((f, i) => (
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

      {rows.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-white/5 bg-ink-800/40 p-8">
          <EmptyState icon={<Users className="h-5 w-5" />} title="Roster empty" />
        </div>
      ) : (
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 justify-items-center">
          {rows.map((a) => (
            <UniversityRosterCard key={a.id} athlete={a} />
          ))}
        </div>
      )}
    </div>
  );
}

function UniversityRosterCard({ athlete }: { athlete: AthleteData }) {
  const navigate = useNavigate();
  const meta = META[athlete.id] ?? { deals: 0, health: 80, risk: "low" as const };
  const risk = meta.risk;
  const dotTone =
    risk === "medium"
      ? "bg-amber-400 ring-amber-300/40"
      : "bg-emerald-400 ring-emerald-300/40";

  return (
    <div className="relative">
      <AthleteCard3D
        university={athlete.university}
        athlete={athlete}
        scale={0.92}
        hideToggle
        rosterInfo={{
          healthScore: meta.health,
          activeDeals: meta.deals,
          lastSponsor: SPONSOR_FOR[athlete.initials],
          complianceNote:
            risk === "medium"
              ? "Flagged · missed content deadline. 48h grace window open."
              : "NCAA eligibility OK · disclosures current",
          pastDealsCount: athlete.pastDeals.length,
          primaryLabel: "Open record",
          onPrimaryAction: () => navigate(`/university/roster/${athlete.id}`),
          hideShortlist: true,
        }}
      />

      <span
        className="absolute top-3 right-3 z-20 h-2.5 w-2.5 rounded-full ring-2"
        title={risk === "medium" ? "Risk: medium" : "Risk: low"}
      >
        <span className={`absolute inset-0 rounded-full ${dotTone}`} />
      </span>
    </div>
  );
}

function AthleteRecord({ id, demo }: { id: string; demo: boolean }) {
  const a = ATHLETES_BY_ID[id] ?? ATHLETES[0];
  const meta = META[a.id] ?? { deals: 0, health: 80, risk: "low" as const };

  return (
    <div className="max-w-[1100px] mx-auto">
      <Link to="/university/roster" className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-primary">
        <ArrowLeft className="h-3 w-3" />
        Roster
      </Link>

      <PageHeader
        eyebrow={<>{a.positionShort} · {a.position} · {a.year}</>}
        title={<>{a.name}</>}
        description={demo ? `Health score ${meta.health} · ${meta.deals} active deals · NCAA eligibility OK` : "Enable demo data to preview the full record."}
      />

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {[
          { l: "Eligibility", v: "OK" },
          { l: "NIL earnings YTD", v: demo ? "$6,450" : "$0" },
          { l: "Active deals", v: demo ? meta.deals : 0 },
        ].map((k) => (
          <div key={k.l} className="rounded-2xl border border-white/5 bg-ink-800/40 p-4">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">{k.l}</div>
            <div className="mt-1.5 text-[22px] font-semibold text-text-primary">{k.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Recent deals</div>
          <div className="mt-3 space-y-1.5">
            {demo && [LOGOS.nike, LOGOS.adidas, LOGOS.puma].map((b, i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                <BrandLogo logo={b} height={12} mono />
                <div className="flex-1 text-[12px] text-text-primary">Campaign {i + 1}</div>
                <div className="text-[11px] text-text-muted">$1,{200 + i * 200}</div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">Paid</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Compliance timeline</div>
          <div className="mt-3 space-y-2 text-[11.5px] text-text-secondary">
            <div>Apr 22 · Disclosure verified on Nike submission.</div>
            <div>Apr 15 · Counter sent on adidas deal — rate bumped.</div>
            <div>Apr 08 · NCAA annual form filed.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
