import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Compass, Search, SlidersHorizontal, X, Scale } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import { useShortlist } from "@/components/shell/ShortlistContext";
import AthleteCard3D from "@/components/landing/AthleteCard3D";
import BrandLogo from "@/components/ui/BrandLogo";
import { ATHLETES, type AthleteData, type UniversityKey } from "@/lib/athletes";
import { LOGOS, type Logo } from "@/lib/logos";

type PriceBand = "any" | "lt-1k" | "1k-2k" | "2k-plus";

const PRICE_BANDS: { id: PriceBand; label: string }[] = [
  { id: "any", label: "Any rate" },
  { id: "lt-1k", label: "< $1k" },
  { id: "1k-2k", label: "$1k–$2k" },
  { id: "2k-plus", label: "$2k+" },
];

const SPORT_CHIPS = [
  "All sports",
  "Football",
  "Basketball",
  "Soccer",
  "Track",
  "Rowing",
  "Volleyball",
] as const;

type SportChip = (typeof SPORT_CHIPS)[number];

const CATEGORIES = [
  "All",
  "Apparel",
  "Footwear",
  "Lifestyle",
  "Recovery",
  "Local",
  "Heritage",
] as const;

type Category = (typeof CATEGORIES)[number];

const UNI_CHIPS: { id: "all" | UniversityKey; label: string; logo?: Logo }[] = [
  { id: "all", label: "All universities" },
  { id: "colorado", label: "Colorado", logo: LOGOS.colorado },
  { id: "asu", label: "ASU", logo: LOGOS.asu },
  { id: "harvard", label: "Harvard", logo: LOGOS.harvard },
  { id: "west_virginia", label: "West Virginia", logo: LOGOS.west_virginia },
  { id: "adams_state", label: "Adams State", logo: LOGOS.adams_state },
];

function parseRate(value: string): number {
  // "$1.2k" -> 1200, "$900" -> 900
  const cleaned = value.replace(/[$,\s]/g, "").toLowerCase();
  if (cleaned.endsWith("k")) {
    return Math.round(parseFloat(cleaned.slice(0, -1)) * 1000);
  }
  return Math.round(parseFloat(cleaned));
}

function athleteMatchesSport(a: AthleteData, sport: SportChip): boolean {
  if (sport === "All sports") return true;
  const p = a.position.toLowerCase();
  const ps = a.positionShort.toLowerCase();
  switch (sport) {
    case "Football":
      return ["receiver", "back", "quarterback", "linebacker"].some((k) => p.includes(k));
    case "Basketball":
      return ["guard", "forward", "center"].some((k) => p.includes(k)) && !p.includes("mid");
    case "Soccer":
      return ["midfielder", "forward"].some((k) => p.includes(k)) && ps !== "f";
    case "Track":
      return p.includes("sprint") || p.includes("cross country") || ps === "t&f";
    case "Rowing":
      return p.includes("row");
    case "Volleyball":
      return p.includes("volley") || ps === "oh";
    default:
      return true;
  }
}

function athleteMatchesCategory(a: AthleteData, cat: Category): boolean {
  if (cat === "All") return true;
  const hay = a.bestFor.join(" ").toLowerCase();
  return hay.includes(cat.toLowerCase());
}

export default function SponsorDiscover() {
  const shortlist = useShortlist();
  const [query, setQuery] = useState("");
  const [uni, setUni] = useState<"all" | UniversityKey>("all");
  const [sport, setSport] = useState<SportChip>("All sports");
  const [cat, setCat] = useState<Category>("All");
  const [price, setPrice] = useState<PriceBand>("any");
  const [minScore, setMinScore] = useState(80);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeFilterCount =
    (uni !== "all" ? 1 : 0) +
    (sport !== "All sports" ? 1 : 0) +
    (cat !== "All" ? 1 : 0) +
    (price !== "any" ? 1 : 0) +
    (minScore !== 80 ? 1 : 0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ATHLETES.filter((a) => {
      if (uni !== "all" && a.university !== uni) return false;
      if (!athleteMatchesSport(a, sport)) return false;
      if (!athleteMatchesCategory(a, cat)) return false;
      if (a.overall < minScore) return false;
      const low = parseRate(a.rateLow);
      if (price === "lt-1k" && low >= 1000) return false;
      if (price === "1k-2k" && (low < 1000 || low >= 2000)) return false;
      if (price === "2k-plus" && low < 2000) return false;
      if (q) {
        const hay = [a.name, a.position, a.location, a.year, a.bestFor.join(" ")]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, uni, sport, cat, price, minScore]);

  const reset = () => {
    setQuery("");
    setUni("all");
    setSport("All sports");
    setCat("All");
    setPrice("any");
    setMinScore(80);
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-7">
      <PageHeader
        eyebrow={
          <>
            <Compass className="h-3.5 w-3.5" />
            Discover
          </>
        }
        title="Find the right athletes, faster."
        description="Filter the roster by sport, category, and rate. Shortlist up to three athletes to compare side-by-side."
        actions={
          shortlist.ids.length > 0 && (
            <Link
              to={`/sponsor/compare?ids=${shortlist.ids.join(",")}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow"
            >
              <Scale className="h-3.5 w-3.5" />
              Compare {Math.min(shortlist.ids.length, 3)}
            </Link>
          )
        }
      />

      <div className="rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-4 md:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center">
          <div className="flex-1 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-2">
            <Search className="h-3.5 w-3.5 text-text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, position, category…"
              className="flex-1 bg-transparent text-[13px] text-text-primary outline-none placeholder:text-text-muted"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="grid h-5 w-5 place-items-center rounded-full text-text-muted hover:text-text-primary hover:bg-white/10"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            aria-controls="discover-filters-panel"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
              filtersOpen || activeFilterCount > 0
                ? "border-coral-500/40 bg-coral-500/10 text-text-primary"
                : "border-white/10 bg-white/[0.02] text-text-secondary hover:text-text-primary hover:border-white/25"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
            {activeFilterCount > 0 && (
              <span className="grid h-4 min-w-[16px] place-items-center rounded-full bg-gradient-brand px-1 text-[9.5px] font-semibold text-white">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown
              className={`h-3 w-3 transition-transform duration-200 ${filtersOpen ? "rotate-180" : ""}`}
            />
          </button>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11.5px] text-text-secondary hover:text-text-primary hover:border-white/25 transition-colors"
            >
              <X className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>

        <AnimatePresence initial={false}>
          {filtersOpen && (
            <motion.div
              id="discover-filters-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-1 space-y-4 border-t border-white/5 mt-1">
                <div className="flex items-center gap-3 pt-4">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-text-muted shrink-0">
                    Min score
                  </span>
                  <input
                    type="range"
                    min={70}
                    max={95}
                    value={minScore}
                    onChange={(e) => setMinScore(Number(e.target.value))}
                    className="accent-coral-500 flex-1 max-w-xs"
                  />
                  <span className="text-[12px] text-text-primary font-mono w-10 text-right">
                    {minScore}+
                  </span>
                </div>

                <FilterRow label="University">
                  {UNI_CHIPS.map((u) => (
                    <Chip
                      key={u.id}
                      active={uni === u.id}
                      onClick={() => setUni(u.id)}
                    >
                      {u.logo && (
                        <BrandLogo logo={u.logo} height={12} mono={!!u.logo.needsInvert} />
                      )}
                      {u.label}
                    </Chip>
                  ))}
                </FilterRow>

                <FilterRow label="Sport">
                  {SPORT_CHIPS.map((s) => (
                    <Chip key={s} active={sport === s} onClick={() => setSport(s)}>
                      {s}
                    </Chip>
                  ))}
                </FilterRow>

                <FilterRow label="Category">
                  {CATEGORIES.map((c) => (
                    <Chip key={c} active={cat === c} onClick={() => setCat(c)}>
                      {c}
                    </Chip>
                  ))}
                </FilterRow>

                <FilterRow label="Rate">
                  {PRICE_BANDS.map((p) => (
                    <Chip key={p.id} active={price === p.id} onClick={() => setPrice(p.id)}>
                      {p.label}
                    </Chip>
                  ))}
                </FilterRow>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-[12px] text-text-muted">
          <span className="text-text-primary font-medium">{results.length}</span> of{" "}
          {ATHLETES.length} athletes
        </div>
        {shortlist.ids.length > 0 && (
          <div className="text-[12px] text-text-muted">
            <span className="text-text-primary font-medium">{shortlist.ids.length}</span>{" "}
            shortlisted
          </div>
        )}
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.01] py-16 text-center">
          <div className="text-[14px] text-text-secondary">No athletes match those filters.</div>
          <button
            type="button"
            onClick={reset}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11.5px] text-text-primary hover:bg-white/[0.06]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:gap-8 justify-items-center grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((a) => (
            <DiscoverCard
              key={a.id}
              athlete={a}
              shortlisted={shortlist.has(a.id)}
              disabled={!shortlist.has(a.id) && shortlist.ids.length >= 3}
              onToggle={() => shortlist.toggle(a.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function DiscoverCard({
  athlete,
  shortlisted,
  disabled,
  onToggle,
}: {
  athlete: AthleteData;
  shortlisted: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  const handleShortlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!disabled || shortlisted) onToggle();
  };

  return (
    <div className="relative">
      <AthleteCard3D
        university={athlete.university}
        athlete={athlete}
        scale={0.96}
        hideToggle
        isShortlisted={shortlisted}
        onShortlistExternal={handleShortlist}
      />
    </div>
  );
}

function FilterRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted mb-2">
        {label}
      </div>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] transition-colors ${
        active
          ? "border-coral-500/40 bg-coral-500/10 text-text-primary"
          : "border-white/10 bg-white/[0.02] text-text-secondary hover:text-text-primary hover:bg-white/[0.06]"
      }`}
    >
      {children}
    </button>
  );
}
