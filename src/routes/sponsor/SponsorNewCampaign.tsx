import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Sparkles,
  Search,
  X,
  Calendar,
  Target,
  Trophy,
  Rocket,
  Heart,
  Film,
  Camera,
  Image as ImageIcon,
  PlayCircle,
} from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import BrandLogo from "@/components/ui/BrandLogo";
import GradientButton from "@/components/ui/GradientButton";
import { LOGOS } from "@/lib/logos";

const STEPS = ["Goal", "Audience", "Budget", "Content", "Review"] as const;

interface Goal {
  id: string;
  label: string;
  desc: string;
  icon: typeof Target;
  recommendedFormats: string[];
  typicalCpm: string;
  goodFor: string[];
}

const GOALS: Goal[] = [
  {
    id: "awareness",
    label: "Brand awareness",
    desc: "Get in front of new campus audiences.",
    icon: Target,
    recommendedFormats: ["short-vertical", "story-takeover"],
    typicalCpm: "$4–$8 CPM",
    goodFor: ["New market", "Season opener"],
  },
  {
    id: "launch",
    label: "Product launch",
    desc: "Drive awareness on a specific new product.",
    icon: Rocket,
    recommendedFormats: ["short-vertical", "photo-set"],
    typicalCpm: "$6–$12 CPM",
    goodFor: ["New SKU", "Reveal moments"],
  },
  {
    id: "community",
    label: "Community story",
    desc: "Tell a story rooted in a university's identity.",
    icon: Heart,
    recommendedFormats: ["long-form", "photo-set"],
    typicalCpm: "$8–$15 CPM",
    goodFor: ["Local markets", "Authentic fit"],
  },
  {
    id: "sales",
    label: "Direct sales",
    desc: "Traffic to your site with tracked CTAs.",
    icon: Trophy,
    recommendedFormats: ["short-vertical", "story-takeover"],
    typicalCpm: "$3–$6 CPM",
    goodFor: ["Conversion", "Promotions"],
  },
];

interface Format {
  id: string;
  label: string;
  detail: string;
  icon: typeof Film;
  duration: string;
}

const FORMATS: Format[] = [
  { id: "short-vertical", label: "Short vertical", detail: "TikTok / Reels", icon: Film, duration: "30–60 sec" },
  { id: "long-form", label: "Long-form", detail: "YouTube / campus pages", icon: PlayCircle, duration: "60–120 sec" },
  { id: "photo-set", label: "Photo set", detail: "Editorial or lifestyle", icon: Camera, duration: "3–5 images" },
  { id: "story-takeover", label: "Story takeover", detail: "High impression volume", icon: ImageIcon, duration: "24h window" },
];

type SportId = "Football" | "Basketball" | "Soccer" | "Softball" | "Track" | "Volleyball";
const SPORTS: SportId[] = ["Football", "Basketball", "Soccer", "Softball", "Track", "Volleyball"];

// Goal-driven sport suggestions
const GOAL_DEFAULT_SPORTS: Record<string, SportId[]> = {
  awareness: ["Football", "Basketball", "Soccer"],
  launch: ["Football", "Basketball"],
  community: ["Soccer", "Track", "Volleyball"],
  sales: ["Football", "Basketball", "Soccer"],
};

const UNIS = [
  { key: "colorado" as const, logo: LOGOS.colorado, name: "Colorado Buffaloes", athletes: 340 },
  { key: "asu" as const, logo: LOGOS.asu, name: "ASU Sun Devils", athletes: 290 },
  { key: "harvard" as const, logo: LOGOS.harvard, name: "Harvard Crimson", athletes: 195 },
  { key: "west_virginia" as const, logo: LOGOS.west_virginia, name: "West Virginia Mountaineers", athletes: 225 },
  { key: "adams_state" as const, logo: LOGOS.adams_state, name: "Adams State Grizzlies", athletes: 120 },
];

const BUDGET_MIN = 500;
const BUDGET_MAX = 500_000;
const BUDGET_PRESETS = [
  { label: "Pilot", amount: 5_000 },
  { label: "Campaign", amount: 25_000 },
  { label: "Season", amount: 100_000 },
];

const DEADLINES = [
  { id: "2w", label: "2 weeks", hint: "Fast, tight turnaround" },
  { id: "1m", label: "1 month", hint: "Balanced pacing" },
  { id: "flex", label: "Flexible", hint: "Athletes pick optimal windows" },
];

function calcStats(budget: number, selectedCount: number) {
  const athletes = Math.max(1, Math.min(120, Math.round(budget / (2_200 + 300 * (selectedCount || 1)))));
  const deals = Math.max(1, Math.round(athletes * 1.4));
  const reach = (budget * 46).toLocaleString();
  const perAthlete = `$${Math.round(budget / athletes).toLocaleString()}`;
  return { athletes, deals, reach, perAthlete };
}

export default function SponsorNewCampaign() {
  const location = useLocation();
  const navigate = useNavigate();
  const initState = (location.state ?? {}) as Record<string, unknown>;

  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<string | null>(null);
  const [selectedUnis, setSelectedUnis] = useState<string[]>(
    initState.university ? [initState.university as string] : []
  );
  const [selectedSports, setSelectedSports] = useState<Record<string, SportId[]>>(
    initState.university ? { [initState.university as string]: ["Football", "Basketball"] } : {}
  );
  const [uniSearch, setUniSearch] = useState("");
  const [budget, setBudget] = useState<number>(
    typeof initState.budget === "number" ? initState.budget : 25_000
  );
  const [format, setFormat] = useState<string | null>(null);
  const [deadline, setDeadline] = useState<string>("1m");
  const [deadlineDate, setDeadlineDate] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initState.university) setStep(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleUni = (key: string) => {
    setSelectedUnis((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
    // If opening a uni and there's a goal, pre-fill recommended sports
    setSelectedSports((prev) => {
      if (prev[key]) return prev;
      const defaults = goal ? GOAL_DEFAULT_SPORTS[goal] ?? [] : [];
      return defaults.length ? { ...prev, [key]: defaults } : prev;
    });
  };

  const toggleSport = (uniKey: string, sport: SportId) => {
    setSelectedSports((prev) => {
      const cur = prev[uniKey] ?? [];
      return {
        ...prev,
        [uniKey]: cur.includes(sport) ? cur.filter((s) => s !== sport) : [...cur, sport],
      };
    });
  };

  // When goal is picked, pre-fill recommended format if none yet
  useEffect(() => {
    if (goal && !format) {
      const rec = GOALS.find((g) => g.id === goal)?.recommendedFormats?.[0];
      if (rec) setFormat(rec);
    }
  }, [goal, format]);

  const stats = useMemo(() => calcStats(budget, selectedUnis.length), [budget, selectedUnis.length]);

  const canContinue = (): boolean => {
    if (step === 0) return goal != null;
    if (step === 1) return selectedUnis.length > 0;
    if (step === 2) return budget >= BUDGET_MIN;
    if (step === 3) return format != null;
    return true;
  };

  const selectedUniObjs = UNIS.filter((u) => selectedUnis.includes(u.key));

  const filteredUnis = UNIS.filter((u) =>
    uniSearch.trim() === ""
      ? true
      : u.name.toLowerCase().includes(uniSearch.trim().toLowerCase()),
  );

  const handleSubmit = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      navigate("/sponsor/campaigns/c-1");
    }, 700);
  };

  const saveDraft = () => {
    navigate("/sponsor/campaigns");
  };

  const goToStep = (i: number) => {
    if (i <= step) setStep(i);
  };

  const recommendedFormats = goal ? GOALS.find((g) => g.id === goal)?.recommendedFormats ?? [] : [];

  return (
    <div className="max-w-[960px] mx-auto">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-[12px] text-text-muted hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-3 w-3" />
        Back
      </button>

      <PageHeader
        eyebrow={<>New campaign · draft</>}
        title={<>Launch a new <span className="font-serif italic gradient-text">campaign</span></>}
        description="Five short steps. We'll match athletes and pre-fill briefs as you go."
      />

      {/* Progress bar — clickable */}
      <div className="mt-8 flex items-center gap-1.5">
        {STEPS.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => goToStep(i)}
            disabled={i > step}
            className={`flex-1 h-1.5 rounded-full transition-colors ${
              i < step
                ? "bg-gradient-brand cursor-pointer hover:brightness-110"
                : i === step
                  ? "bg-gradient-brand opacity-70"
                  : "bg-white/10 cursor-default"
            }`}
            aria-label={`Step ${i + 1}: ${s}${i < step ? " (completed)" : ""}`}
          />
        ))}
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[11px] text-text-muted">
        <span>
          Step <span className="text-text-primary tabular-nums">{step + 1}</span>
          <span className="mx-1 text-text-faint">/</span>
          {STEPS.length} · <span className="text-text-primary">{STEPS[step]}</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <Sparkles className="h-3 w-3 text-brand-400" />
          Autosaved
        </span>
      </div>

      {/* Step content */}
      <div className="mt-6 rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-7">

        {/* Step 0 — Goal */}
        {step === 0 && (
          <>
            <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-medium">Goal</div>
            <h2 className="mt-2 text-[22px] font-semibold text-text-primary">
              What outcome are you chasing?
            </h2>
            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {GOALS.map((g) => {
                const active = goal === g.id;
                const Icon = g.icon;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGoal(g.id)}
                    className={`group text-left rounded-xl border p-4 transition-all ${
                      active
                        ? "border-coral-500/50 bg-gradient-brand-soft shadow-[0_0_0_1px_rgba(244,63,94,0.2)]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className={`grid h-9 w-9 place-items-center rounded-lg transition-colors ${
                        active ? "bg-gradient-brand text-white" : "bg-white/[0.05] text-text-muted"
                      }`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div
                        className={`h-4 w-4 rounded-full border-2 grid place-items-center shrink-0 transition-colors ${
                          active ? "border-coral-500 bg-coral-500" : "border-white/25"
                        }`}
                      >
                        {active && <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />}
                      </div>
                    </div>
                    <div className="mt-3 text-[13.5px] font-semibold text-text-primary">{g.label}</div>
                    <div className="mt-1 text-[12px] text-text-secondary leading-snug">{g.desc}</div>
                    <div className="mt-2 text-[10.5px] text-text-muted leading-relaxed">
                      <span className="text-text-secondary/90">Recommended:</span>{" "}
                      {g.recommendedFormats
                        .map((fid) => FORMATS.find((f) => f.id === fid)?.label ?? fid)
                        .join(" · ")}
                    </div>
                    <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[10.5px]">
                      <span className="text-text-muted">{g.typicalCpm}</span>
                      <div className="flex gap-1">
                        {g.goodFor.map((tag) => (
                          <span key={tag} className="rounded-full bg-white/[0.05] px-1.5 py-0.5 text-text-secondary">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Step 1 — Audience */}
        {step === 1 && (
          <>
            <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-medium">Audience</div>
            <h2 className="mt-2 text-[22px] font-semibold text-text-primary">
              Which universities and sports?
            </h2>

            {/* Search */}
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 focus-within:border-white/25 transition-colors">
              <Search className="h-3.5 w-3.5 text-text-muted shrink-0" />
              <input
                value={uniSearch}
                onChange={(e) => setUniSearch(e.target.value)}
                placeholder="Search schools…"
                className="flex-1 bg-transparent text-[13px] text-text-primary outline-none placeholder:text-text-muted"
              />
              {uniSearch && (
                <button
                  type="button"
                  onClick={() => setUniSearch("")}
                  className="grid h-5 w-5 place-items-center rounded-full text-text-muted hover:text-text-primary hover:bg-white/5 transition-colors"
                  aria-label="Clear search"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Selected chip row */}
            {selectedUniObjs.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {selectedUniObjs.map((u) => (
                  <button
                    key={u.key}
                    type="button"
                    onClick={() => toggleUni(u.key)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/40 bg-brand-500/10 px-2.5 py-1 text-[11px] text-text-primary hover:bg-brand-500/15 transition-colors"
                  >
                    <BrandLogo logo={u.logo} height={12} mono={false} />
                    {u.name}
                    <X className="h-2.5 w-2.5" />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredUnis.map((uni) => {
                const active = selectedUnis.includes(uni.key);
                const sports = selectedSports[uni.key] ?? [];
                return (
                  <div
                    key={uni.key}
                    className={`rounded-xl border p-4 cursor-pointer transition-all ${
                      active
                        ? "border-coral-500/45 bg-gradient-brand-soft shadow-[0_0_0_1px_rgba(244,63,94,0.15)]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20"
                    }`}
                    onClick={() => toggleUni(uni.key)}
                    role="checkbox"
                    aria-checked={active}
                    tabIndex={0}
                    onKeyDown={(e) => e.key === " " && toggleUni(uni.key)}
                  >
                    <div className="flex items-center justify-between">
                      <BrandLogo logo={uni.logo} height={20} mono={false} />
                      <div className="flex items-center gap-2">
                        <span className="text-[10.5px] text-text-muted">{uni.athletes}</span>
                        <div
                          className={`h-4 w-4 rounded border-2 grid place-items-center shrink-0 transition-colors ${
                            active ? "border-coral-500 bg-coral-500" : "border-white/25"
                          }`}
                        >
                          {active && <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />}
                        </div>
                      </div>
                    </div>
                    <div className="mt-1 text-[11px] text-text-secondary">{uni.name}</div>
                    {active && (
                      <div
                        className="mt-3 flex flex-wrap gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {SPORTS.map((s) => {
                          const on = sports.includes(s);
                          const isRecommended = goal && GOAL_DEFAULT_SPORTS[goal]?.includes(s);
                          return (
                            <button
                              key={s}
                              type="button"
                              onClick={() => toggleSport(uni.key, s)}
                              className={`relative rounded-full px-2 py-0.5 text-[10px] font-medium border transition-colors ${
                                on
                                  ? "bg-coral-500/20 text-text-primary border-coral-500/45"
                                  : "bg-white/5 text-text-muted border-white/10 hover:border-white/25 hover:text-text-secondary"
                              }`}
                            >
                              {s}
                              {isRecommended && !on && (
                                <span className="absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-brand-400" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
              {filteredUnis.length === 0 && (
                <div className="col-span-full text-center py-8 text-[12.5px] text-text-muted">
                  No schools match "{uniSearch}".
                </div>
              )}
            </div>

            {/* Audience estimate */}
            {selectedUniObjs.length > 0 && (
              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-text-muted uppercase tracking-[0.15em]">Matched audience</span>
                  <span className="text-text-primary font-medium tabular-nums">
                    {selectedUniObjs.reduce((sum, u) => sum + u.athletes, 0)} athletes
                  </span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-brand transition-all duration-500"
                    style={{ width: `${Math.min(100, (selectedUniObjs.length / UNIS.length) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </>
        )}

        {/* Step 2 — Budget */}
        {step === 2 && (
          <>
            <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-medium">Budget</div>
            <h2 className="mt-2 text-[22px] font-semibold text-text-primary">
              How much to put behind this?
            </h2>

            {/* Presets */}
            <div className="mt-5 flex gap-2 flex-wrap">
              {BUDGET_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setBudget(p.amount)}
                  className={`rounded-full border px-4 py-1.5 text-[12px] transition-colors ${
                    budget === p.amount
                      ? "border-coral-500/50 bg-coral-500/10 text-text-primary"
                      : "border-white/10 bg-white/[0.03] text-text-secondary hover:border-white/20 hover:text-text-primary"
                  }`}
                >
                  {p.label} · ${p.amount.toLocaleString()}
                </button>
              ))}
            </div>

            <div className="mt-5">
              <div className="flex items-end justify-between mb-3">
                <div>
                  <div className="text-[11px] text-text-muted">Total budget</div>
                  <div className="text-[30px] font-bold text-text-primary mt-0.5 tabular-nums">
                    ${budget.toLocaleString()}
                  </div>
                </div>
                <div className="text-right text-[11px] text-text-muted">
                  <div>${BUDGET_MIN.toLocaleString()} min</div>
                  <div>${BUDGET_MAX.toLocaleString()} max</div>
                </div>
              </div>

              <input
                type="range"
                min={BUDGET_MIN}
                max={BUDGET_MAX}
                step={500}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full cursor-pointer h-2 accent-brand-500"
              />

              <div className="mt-6 grid grid-cols-4 gap-3">
                {[
                  { label: "Est. athletes", value: `${stats.athletes}` },
                  { label: "Est. deals", value: `${stats.deals}` },
                  { label: "Est. reach", value: stats.reach },
                  { label: "Per athlete", value: stats.perAthlete },
                ].map((tile) => (
                  <div key={tile.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">{tile.label}</div>
                    <div className="text-[18px] font-bold text-text-primary mt-1 tabular-nums">{tile.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-[11.5px] text-text-muted">
                <Sparkles className="inline h-3 w-3 mr-1 text-brand-400" />
                This budget competes with {Math.max(3, Math.floor(budget / 4500))} open campaigns in the matched audience this cycle.
              </div>
            </div>
          </>
        )}

        {/* Step 3 — Content */}
        {step === 3 && (
          <>
            <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-medium">Content</div>
            <h2 className="mt-2 text-[22px] font-semibold text-text-primary">
              What should athletes make?
            </h2>
            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {FORMATS.map((f) => {
                const active = format === f.id;
                const isRec = recommendedFormats.includes(f.id);
                const Icon = f.icon;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFormat(f.id)}
                    className={`group text-left rounded-xl border p-4 transition-all relative ${
                      active
                        ? "border-coral-500/50 bg-gradient-brand-soft shadow-[0_0_0_1px_rgba(244,63,94,0.2)]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                    }`}
                  >
                    {isRec && (
                      <span
                        className="absolute top-3 right-3 rounded-full bg-brand-500/20 border border-brand-500/40 px-2 py-0.5 text-[9.5px] font-medium"
                        style={{ color: "#FBBF24" }}
                      >
                        Recommended
                      </span>
                    )}
                    <div className="flex items-start gap-3">
                      <div className={`grid h-10 w-10 place-items-center rounded-lg transition-colors ${
                        active ? "bg-gradient-brand text-white" : "bg-white/[0.05] text-text-muted"
                      }`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13.5px] font-semibold text-text-primary">{f.label}</div>
                        <div className="mt-0.5 text-[11.5px] text-text-secondary">{f.detail}</div>
                        <div className="mt-1 text-[10.5px] text-text-muted">{f.duration}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Content calendar / deadline */}
            <div className="mt-6">
              <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-medium inline-flex items-center gap-1.5">
                <Calendar className="h-3 w-3" />
                Deadline
              </div>
              <div className="mt-2.5 grid sm:grid-cols-3 gap-2">
                {DEADLINES.map((d) => {
                  const on = deadline === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDeadline(d.id)}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        on
                          ? "border-coral-500/45 bg-coral-500/[0.08]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <div className="text-[13px] font-semibold text-text-primary">{d.label}</div>
                      <div className="mt-0.5 text-[11px] text-text-muted">{d.hint}</div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4">
                <label className="text-[11px] text-text-muted block mb-1.5">Target ship date (optional)</label>
                <input
                  type="date"
                  value={deadlineDate}
                  onChange={(e) => setDeadlineDate(e.target.value)}
                  className="w-full max-w-xs rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-[13px] text-text-primary outline-none focus:border-white/25"
                />
              </div>
            </div>
          </>
        )}

        {/* Step 4 — Review */}
        {step === 4 && (
          <>
            <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-medium">Review</div>
            <h2 className="mt-2 text-[22px] font-semibold text-text-primary">
              Ready to send to compliance?
            </h2>
            <div className="mt-5 space-y-2">
              <ReviewRow
                k="Goal"
                onEdit={() => setStep(0)}
                content={<span className="text-text-primary text-[12.5px]">{GOALS.find((g) => g.id === goal)?.label}</span>}
              />
              <ReviewRow
                k="Universities"
                onEdit={() => setStep(1)}
                content={
                  <div className="flex items-center gap-3 flex-wrap justify-end">
                    {selectedUniObjs.map((u) => (
                      <BrandLogo key={u.key} logo={u.logo} height={16} mono={false} />
                    ))}
                  </div>
                }
              />
              <ReviewRow
                k="Sports"
                onEdit={() => setStep(1)}
                content={
                  <div className="flex flex-col items-end gap-1">
                    {selectedUniObjs.map((u) => {
                      const sp = selectedSports[u.key] ?? [];
                      return (
                        <div key={u.key} className="text-[11.5px] text-text-primary">
                          <span className="text-text-muted">{u.name.split(" ")[0]}:</span>{" "}
                          {sp.length > 0 ? sp.join(", ") : <span className="text-amber-400">none</span>}
                        </div>
                      );
                    })}
                  </div>
                }
              />
              <ReviewRow
                k="Budget"
                onEdit={() => setStep(2)}
                content={<span className="text-text-primary text-[12.5px] tabular-nums">${budget.toLocaleString()}</span>}
              />
              <ReviewRow
                k="Format"
                onEdit={() => setStep(3)}
                content={<span className="text-text-primary text-[12.5px]">{FORMATS.find((f) => f.id === format)?.label}</span>}
              />
              <ReviewRow
                k="Deadline"
                onEdit={() => setStep(3)}
                content={
                  <span className="text-text-primary text-[12.5px]">
                    {DEADLINES.find((d) => d.id === deadline)?.label}
                    {deadlineDate ? ` · ${deadlineDate}` : ""}
                  </span>
                }
              />
              <ReviewRow
                k="Disclosure"
                content={<span className="text-text-primary text-[12.5px]">#ad baked automatically by PLAYR</span>}
              />
            </div>
          </>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-[12.5px] font-medium text-text-primary disabled:opacity-35 hover:bg-white/[0.08] hover:border-white/30 transition-colors"
        >
          Back
        </button>

        <div className="flex items-center gap-2">
          {step === STEPS.length - 1 && (
            <button
              type="button"
              onClick={saveDraft}
              className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-[12.5px] font-medium text-text-secondary hover:text-text-primary hover:bg-white/[0.06] hover:border-white/20 transition-colors"
            >
              Save draft
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              disabled={!canContinue()}
              className="rounded-full bg-gradient-brand px-7 py-2.5 text-[13px] font-semibold text-white shadow-glow-sm hover:shadow-glow transition-shadow disabled:opacity-40"
            >
              Continue
            </button>
          ) : (
            <GradientButton
              size="md"
              loading={submitting}
              iconRight={!submitting ? <ArrowUpRight className="h-3.5 w-3.5" /> : undefined}
              onClick={handleSubmit}
            >
              Submit to compliance
            </GradientButton>
          )}
        </div>
      </div>
    </div>
  );
}

function ReviewRow({
  k,
  content,
  onEdit,
}: {
  k: string;
  content: React.ReactNode;
  onEdit?: () => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 group">
      <span className="text-[12px] text-text-muted w-28 shrink-0">{k}</span>
      <div className="flex-1 flex items-center justify-end gap-3 min-w-0">
        {content}
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="text-[11px] text-text-muted hover:text-text-primary transition-colors opacity-0 group-hover:opacity-100"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}
