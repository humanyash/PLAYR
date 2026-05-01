import { useState, useMemo, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Sparkles,
  Download,
  Share2,
  ArrowUpRight,
  AlertCircle,
  Eye,
  DollarSign,
  ShoppingCart,
  Info,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import { useDemo } from "@/components/shell/DemoContext";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";

type TimeRange = "7d" | "30d" | "90d" | "YTD";
type BreakdownDim = "University" | "Sport" | "Content";

// ──────────────────────────────────────────────────────────────────────
// Page
// ──────────────────────────────────────────────────────────────────────

export default function SponsorAnalytics() {
  const { demo } = useDemo();
  const [range, setRange] = useState<TimeRange>("30d");
  const [insightSlide, setInsightSlide] = useState(0);
  const [openInsight, setOpenInsight] = useState<boolean>(false);
  const [breakdownDim, setBreakdownDim] = useState<BreakdownDim>("University");

  useEffect(() => {
    setOpenInsight(false);
  }, [insightSlide]);

  if (!demo) {
    return (
      <div className="max-w-[1200px] mx-auto">
        <PageHeader
          eyebrow="Analytics"
          title={<>How is Nike <span className="font-serif italic gradient-text">performing</span>?</>}
          description="Benchmark spend vs outcomes per campaign, athlete, and university partner."
        />
        <div className="mt-8 rounded-2xl border border-white/5 bg-ink-800/40 p-8">
          <EmptyState
            icon={<TrendingUp className="h-5 w-5" />}
            title="No data yet"
            description="Analytics populate once your first campaigns finish a cycle."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <PageHeader
          eyebrow="Analytics"
          title={<>How is Nike <span className="font-serif italic gradient-text">performing</span>?</>}
          description="Benchmark spend vs outcomes per campaign, athlete, and university partner."
        />
        <div className="flex items-center gap-2">
          <div className="inline-flex gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
            {(["7d", "30d", "90d", "YTD"] as TimeRange[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setRange(t)}
                className={`px-3 py-1 rounded-full text-[11.5px] font-medium transition-colors ${
                  range === t
                    ? "bg-gradient-brand text-white shadow-glow-sm"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <button type="button" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-text-muted hover:text-text-primary hover:bg-white/[0.06] transition-colors" aria-label="Export CSV">
            <Download className="h-3.5 w-3.5" />
          </button>
          <button type="button" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-text-muted hover:text-text-primary hover:bg-white/[0.06] transition-colors" aria-label="Share">
            <Share2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* AI insights — single-column carousel */}
      <section className="mt-8 relative rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-4 shadow-card">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">AI insights</div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous insight"
              onClick={() => setInsightSlide((s) => (s - 1 + INSIGHTS.length) % INSIGHTS.length)}
              className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-text-muted hover:text-text-primary transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next insight"
              onClick={() => setInsightSlide((s) => (s + 1) % INSIGHTS.length)}
              className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-text-muted hover:text-text-primary transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex gap-1.5 justify-center mb-2">
          {INSIGHTS.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Insight ${i + 1}`}
              onClick={() => setInsightSlide(i)}
              className={`h-1.5 rounded-full transition-all ${
                insightSlide === i ? "w-6 bg-gradient-brand" : "w-1.5 bg-white/20 hover:bg-white/35"
              }`}
            />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <InsightCard
            key={insightSlide}
            insight={INSIGHTS[insightSlide]}
            open={openInsight}
            onToggle={() => setOpenInsight((o) => !o)}
          />
        </AnimatePresence>
      </section>

      {/* KPIs — slimmed to 4 */}
      <section className="mt-6 grid gap-3 grid-cols-2 md:grid-cols-4">
        {KPIS.map((k) => (
          <KpiTile key={k.label} kpi={k} />
        ))}
      </section>

      {/* Main chart with crosshair tooltip */}
      <section className="mt-6 rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Reach & engagement</div>
            <div className="mt-0.5 text-[13.5px] text-text-primary">
              Last {range} · industry benchmark overlay
            </div>
          </div>
          <div className="flex items-center gap-3 text-[11.5px]">
            <LegendDot colorVar="--chart-primary" label="Reach" />
            <LegendDot colorVar="--chart-secondary" label="Engagement" />
            <LegendDot colorVar="--chart-muted" label="Benchmark" dashed />
          </div>
        </div>
        <InteractiveChart range={range} />
      </section>

      {/* Breakdown with tabs */}
      <section className="mt-6 rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5 shadow-card">
        <div className="flex items-center justify-between">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
            Breakdown
          </div>
          <div className="inline-flex gap-1 rounded-full border border-white/10 bg-white/[0.02] p-1">
            {(["University", "Sport", "Content"] as BreakdownDim[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setBreakdownDim(d)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                  breakdownDim === d
                    ? "bg-white/10 text-text-primary"
                    : "text-text-muted hover:text-text-secondary"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
        <BreakdownBars data={BREAKDOWNS[breakdownDim]} />
      </section>

      {/* Top athletes (compact 3) */}
      <section className="mt-6 rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-5 shadow-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-brand-400" />
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Top athletes</div>
          </div>
          <Link to="/sponsor/roster" className="text-[11px] text-text-muted hover:text-text-primary transition-colors">
            View all →
          </Link>
        </div>
        <div className="space-y-1.5">
          {TOP_ATHLETES.slice(0, 3).map((a, i) => (
            <AthleteRow key={a.name} a={a} rank={i + 1} />
          ))}
        </div>
      </section>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────
// Data
// ──────────────────────────────────────────────────────────────────────

const KPIS = [
  { label: "Reach", value: "682K", delta: "+18%", up: true, icon: Eye, peak: "124K on Fri" },
  { label: "Engagement", value: "4.7%", delta: "+0.6 pts", up: true, icon: Sparkles, peak: "6.1% peak" },
  { label: "CPM", value: "$4.12", delta: "+9%", up: false, icon: DollarSign, peak: "$3.60 low" },
  { label: "Conversions", value: "3,284", delta: "+24%", up: true, icon: ShoppingCart, peak: "412 on Sat" },
] as const;

const INSIGHTS = [
  {
    tone: "warn" as const,
    title: "CPM creeping up",
    body: "Reach +18% but CPM +9% — consider micro-influencer shift.",
    detail: "Nike First Pair saw a 22% CPM jump in the last 14 days. Athletes under 50K followers delivered 31% lower CPM for comparable engagement quality.",
    icon: AlertCircle,
  },
  {
    tone: "good" as const,
    title: "BTS overperforming",
    body: "Behind-the-scenes drives 2.3× engagement of product shots.",
    detail: "Over 412 posts in the last 30 days, lifestyle BTS averaged 7.2% engagement vs 3.1% for staged product content.",
    icon: Sparkles,
  },
  {
    tone: "info" as const,
    title: "Colorado leading",
    body: "38% of reach from 24% of budget — consider doubling down.",
    detail: "4 of 10 top performers are CU athletes. Average follower growth 2.2× your portfolio, lowest rejection rate at 3%.",
    icon: TrendingUp,
  },
];

/** Mock post count for tooltip “raw count” from share % */
const BREAKDOWN_BASE_TOTAL = 1840;

const BREAKDOWNS: Record<BreakdownDim, { label: string; value: number; logo?: (typeof LOGOS)[keyof typeof LOGOS] }[]> = {
  University: [
    { label: "Colorado", value: 38, logo: LOGOS.colorado },
    { label: "Arizona State", value: 24, logo: LOGOS.asu },
    { label: "Harvard", value: 18, logo: LOGOS.harvard },
    { label: "West Virginia", value: 14, logo: LOGOS.west_virginia },
    { label: "Other", value: 6 },
  ],
  Sport: [
    { label: "Football", value: 42 },
    { label: "Basketball", value: 28 },
    { label: "Soccer", value: 14 },
    { label: "Track & Field", value: 10 },
    { label: "Other", value: 6 },
  ],
  Content: [
    { label: "UGC video", value: 45 },
    { label: "BTS / lifestyle", value: 26 },
    { label: "Product reveal", value: 16 },
    { label: "Story / live", value: 9 },
    { label: "Long-form", value: 4 },
  ],
};

const TOP_ATHLETES = [
  {
    rosterId: "mj" as const,
    name: "Marcus Jenkins",
    initials: "MJ",
    sport: "WR · Football",
    uni: LOGOS.colorado,
    reach: "146K",
    eng: "6.8%",
    trend: "+12%",
    spark: [42, 48, 45, 62, 58, 70, 88, 92, 98, 100],
  },
  {
    rosterId: "ps" as const,
    name: "Priya Shah",
    initials: "PS",
    sport: "Guard · Basketball",
    uni: LOGOS.asu,
    reach: "112K",
    eng: "5.4%",
    trend: "+8%",
    spark: [38, 40, 44, 50, 52, 55, 58, 60, 63, 68],
  },
  {
    rosterId: "kw" as const,
    name: "Kai Williams",
    initials: "KW",
    sport: "Midfield · Soccer",
    uni: LOGOS.harvard,
    reach: "94K",
    eng: "4.9%",
    trend: "+4%",
    spark: [35, 36, 38, 40, 42, 44, 45, 46, 47, 48],
  },
];

// ──────────────────────────────────────────────────────────────────────
// Components
// ──────────────────────────────────────────────────────────────────────

function InsightCard({
  insight,
  open,
  onToggle,
}: {
  insight: (typeof INSIGHTS)[number];
  open: boolean;
  onToggle: () => void;
}) {
  const toneColor =
    insight.tone === "warn"
      ? "#F97316"
      : insight.tone === "good"
        ? "#FBBF24"
        : "#DC2626";
  const Icon = insight.icon;
  return (
    <motion.div
      layout={false}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.2 }}
      className="rounded-2xl border p-4 transition-colors"
      style={{ borderColor: `${toneColor}44`, background: `linear-gradient(135deg, ${toneColor}10, transparent 60%)` }}
    >
      <div className="flex items-start gap-2.5">
        <div className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: `${toneColor}22`, color: toneColor }}>
          <Icon className="h-3.5 w-3.5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[12.5px] font-semibold text-text-primary">{insight.title}</div>
          <div className="mt-1 text-[11.5px] text-text-secondary leading-relaxed">{insight.body}</div>
          <button
            type="button"
            onClick={onToggle}
            className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-medium transition-colors hover:opacity-80"
            style={{ color: toneColor }}
          >
            <Info className="h-3 w-3" />
            {open ? "Hide" : "Why"}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-3 pt-3 border-t border-white/10 text-[11.5px] text-text-secondary leading-relaxed">
              {insight.detail}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function KpiTile({ kpi }: { kpi: (typeof KPIS)[number] }) {
  const Icon = kpi.icon;
  const Trend = kpi.up ? TrendingUp : TrendingDown;
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="relative rounded-2xl border border-white/5 bg-ink-800/40 p-4 hover:border-white/15 hover:bg-ink-800/60 hover:-translate-y-0.5 transition-all duration-200"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-center justify-between">
        <div className="grid h-7 w-7 place-items-center rounded-lg bg-white/[0.05] text-text-muted">
          <Icon className="h-3.5 w-3.5" />
        </div>
        <div className={`inline-flex items-center gap-0.5 text-[10.5px] font-medium tabular-nums ${kpi.up ? "text-emerald-400" : "text-brand-400"}`}>
          <Trend className="h-2.5 w-2.5" />
          {kpi.delta}
        </div>
      </div>
      <div className="mt-3 text-[10px] uppercase tracking-[0.15em] text-text-muted">{kpi.label}</div>
      <div className="mt-1 text-[22px] font-semibold tracking-tight text-text-primary tabular-nums">
        {kpi.value}
      </div>
      <MiniSpark />
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute -top-9 right-2 pointer-events-none rounded-lg border border-white/10 bg-ink-950/95 backdrop-blur-xl px-2.5 py-1 text-[10.5px] text-text-primary font-medium shadow-card-hover z-10"
          >
            {kpi.peak}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MiniSpark() {
  return (
    <svg viewBox="0 0 100 32" className="mt-2 h-8 w-full">
      <path
        d="M0 24 Q20 18 40 20 T80 8 T100 6"
        fill="none"
        stroke="var(--chart-primary)"
        strokeWidth="1.5"
        opacity="0.75"
      />
    </svg>
  );
}

function LegendDot({ colorVar, label, dashed }: { colorVar: string; label: string; dashed?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-text-secondary">
      <span
        className={`h-0.5 w-4 rounded-full ${dashed ? "border-t" : ""}`}
        style={{
          background: dashed ? undefined : `var(${colorVar})`,
          borderColor: dashed ? `var(${colorVar})` : undefined,
          borderStyle: dashed ? "dashed" : undefined,
          borderWidth: dashed ? "1.5px" : undefined,
          height: dashed ? 0 : undefined,
        }}
      />
      {label}
    </span>
  );
}

function buildSeries(range: TimeRange): { reach: number[]; eng: number[] } {
  const len =
    range === "7d" ? 7 : range === "30d" ? 17 : range === "90d" ? 24 : 32;
  const reach: number[] = [];
  const eng: number[] = [];
  let r = 52;
  let e = 34;
  for (let i = 0; i < len; i++) {
    const t = i / Math.max(1, len - 1);
    r += Math.sin(i * 0.55) * 3.2 + t * 28;
    e += Math.cos(i * 0.42) * 2.1 + t * 22;
    reach.push(Math.round(Math.min(145, Math.max(48, r))));
    eng.push(Math.round(Math.min(90, Math.max(30, e))));
  }
  return { reach, eng };
}

// Interactive multi-series area chart with hover crosshair
function InteractiveChart({ range }: { range: TimeRange }) {
  const { reach: REACH, eng: ENG } = useMemo(() => buildSeries(range), [range]);
  const LABELS = useMemo(
    () =>
      REACH.map((_, i) =>
        range === "YTD" ? `Wk ${i + 1}` : range === "90d" ? `Wk ${i + 1}` : `Day ${i + 1}`,
      ),
    [REACH.length, range],
  );
  const W = 1000;
  const H = 220;
  const padX = 24;
  const padY = 14;

  const reachMax = Math.max(...REACH, 1) + 8;
  const reachMin = Math.min(...REACH, 999) - 8;
  const engMax = Math.max(...ENG, 1) + 6;
  const engMin = Math.min(...ENG, 999) - 6;

  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [svgRect, setSvgRect] = useState<DOMRect | null>(null);

  const points = useMemo(() => {
    const step = (W - padX * 2) / Math.max(1, REACH.length - 1);
    return REACH.map((_, i) => ({
      x: padX + i * step,
      reachY:
        padY +
        (H - padY * 2) -
        ((REACH[i] - reachMin) / (reachMax - reachMin)) * (H - padY * 2),
      engY:
        padY +
        (H - padY * 2) -
        ((ENG[i] - engMin) / (engMax - engMin)) * (H - padY * 2),
    }));
  }, [ENG, REACH, engMax, engMin, reachMax, reachMin]);

  const toPath = (arr: number[], min: number, max: number) => {
    const step = (W - padX * 2) / (arr.length - 1);
    return arr
      .map((v, i) => {
        const x = padX + i * step;
        const y = padY + (H - padY * 2) - ((v - min) / (max - min)) * (H - padY * 2);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ");
  };
  const toArea = (arr: number[], min: number, max: number) => {
    return `${toPath(arr, min, max)} L${W - padX} ${H - padY} L${padX} ${H - padY} Z`;
  };

  const handleMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = svgRect ?? (e.currentTarget as SVGSVGElement).getBoundingClientRect();
    if (!svgRect) setSvgRect(rect);
    const localX = ((e.clientX - rect.left) / rect.width) * W;
    const step = (W - padX * 2) / Math.max(1, REACH.length - 1);
    const idx = Math.max(0, Math.min(REACH.length - 1, Math.round((localX - padX) / step)));
    setHoverIdx(idx);
  };

  return (
    <div className="relative mt-4 h-56 rounded-xl border border-white/5 bg-white/[0.015] overflow-hidden">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-full w-full"
        preserveAspectRatio="none"
        onMouseMove={handleMove}
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id="reachGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--chart-primary)" stopOpacity="0.5" />
            <stop offset="1" stopColor="var(--chart-primary)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="engGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--chart-secondary)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--chart-secondary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.2, 0.4, 0.6, 0.8].map((t) => (
          <line
            key={t}
            x1={padX}
            y1={padY + (H - padY * 2) * t}
            x2={W - padX}
            y2={padY + (H - padY * 2) * t}
            stroke="currentColor"
            className="text-white/5"
            strokeWidth="1"
          />
        ))}
        <line
          x1={padX}
          y1={H * 0.45}
          x2={W - padX}
          y2={H * 0.45}
          stroke="var(--chart-muted)"
          strokeDasharray="4 4"
          strokeWidth="1.2"
          opacity="0.45"
        />
        <path d={toArea(REACH, reachMin, reachMax)} fill="url(#reachGrad)" />
        <path d={toPath(REACH, reachMin, reachMax)} fill="none" stroke="var(--chart-primary)" strokeWidth="2" />
        <path d={toArea(ENG, engMin, engMax)} fill="url(#engGrad)" />
        <path d={toPath(ENG, engMin, engMax)} fill="none" stroke="var(--chart-secondary)" strokeWidth="2" />

        {hoverIdx !== null && (
          <g pointerEvents="none">
            <line
              x1={points[hoverIdx].x}
              y1={padY}
              x2={points[hoverIdx].x}
              y2={H - padY}
              stroke="currentColor"
              className="text-white/25"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
            <circle cx={points[hoverIdx].x} cy={points[hoverIdx].reachY} r="4" fill="var(--chart-primary)" />
            <circle cx={points[hoverIdx].x} cy={points[hoverIdx].engY} r="4" fill="var(--chart-secondary)" />
          </g>
        )}
      </svg>
      <AnimatePresence>
        {hoverIdx !== null && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute top-3 left-3 pointer-events-none rounded-lg border border-white/10 bg-ink-950/95 backdrop-blur-xl px-3 py-2 text-[11px] shadow-card"
          >
            <div className="text-text-muted uppercase tracking-wider text-[9.5px]">
              {LABELS[hoverIdx]}
            </div>
            <div className="mt-1 flex gap-4">
              <div>
                <div className="text-text-muted text-[10px]">Reach</div>
                <div className="text-text-primary tabular-nums font-medium" style={{ color: "var(--chart-primary)" }}>
                  {REACH[hoverIdx]}K
                </div>
              </div>
              <div>
                <div className="text-text-muted text-[10px]">Eng %</div>
                <div className="text-text-primary tabular-nums font-medium" style={{ color: "var(--chart-secondary)" }}>
                  {((ENG[hoverIdx] - engMin) / (engMax - engMin) * 5 + 3.5).toFixed(1)}%
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BreakdownBars({ data }: { data: { label: string; value: number; logo?: (typeof LOGOS)[keyof typeof LOGOS] }[] }) {
  const max = Math.max(...data.map((d) => d.value));
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  return (
    <div className="mt-4 space-y-2.5">
      {data.map((d, i) => {
        const isHovered = hoverIdx === i;
        const approxCount = Math.round((d.value / 100) * BREAKDOWN_BASE_TOTAL);
        return (
          <div
            key={d.label}
            onMouseEnter={() => setHoverIdx(i)}
            onMouseLeave={() => setHoverIdx(null)}
            className="group relative"
          >
            {isHovered && (
              <div className="absolute -top-9 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap rounded-lg border border-white/10 bg-ink-950/95 backdrop-blur-xl px-2.5 py-1 text-[10.5px] text-text-primary shadow-card pointer-events-none">
                <span className="font-medium tabular-nums text-text-primary">{d.value}%</span>
                <span className="text-text-muted"> · ~{approxCount.toLocaleString()} posts</span>
              </div>
            )}
            <div className="flex items-center justify-between text-[12px]">
              <span className="inline-flex items-center gap-1.5 text-text-primary">
                {d.logo && <BrandLogo logo={d.logo} height={11} mono={!!d.logo.needsInvert} />}
                {d.label}
              </span>
              <span className={`text-text-muted tabular-nums transition-colors ${isHovered ? "text-text-primary" : ""}`}>
                {d.value}%
              </span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(d.value / max) * 100}%` }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-brand"
                style={{ filter: isHovered ? "brightness(1.15)" : undefined }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AthleteRow({ a, rank }: { a: (typeof TOP_ATHLETES)[number]; rank: number }) {
  const up = !a.trend.startsWith("-");
  const pts = a.spark.map((v, i, arr) => {
    const x = (i / Math.max(1, arr.length - 1)) * 100;
    const y = 32 - (v / 100) * 28;
    return `${x},${y}`;
  });
  const path = `M ${pts.join(" L ")}`;
  return (
    <Link
      to={`/sponsor/roster/${a.rosterId}`}
      aria-label={`Open ${a.name} athlete profile`}
      className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5 hover:bg-white/[0.04] hover:border-white/15 transition-all group"
    >
      <div className="w-6 text-[11px] font-mono text-text-muted tabular-nums">{rank}.</div>
      <div className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-brand shrink-0">
        <div className="absolute inset-[2px] rounded-full bg-ink-800 grid place-items-center text-[11px] font-semibold text-text-primary">
          {a.initials}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-[13px] text-text-primary truncate">{a.name}</span>
          <BrandLogo logo={a.uni} height={11} mono={false} />
        </div>
        <div className="text-[10.5px] text-text-muted">{a.sport}</div>
      </div>
      <svg
        viewBox="0 0 100 32"
        className="hidden sm:block w-16 h-8 shrink-0 text-[var(--chart-primary)] group-hover:drop-shadow-[0_0_6px_rgba(220,38,38,0.45)] transition-all duration-300"
        aria-hidden
      >
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-70 group-hover:opacity-100"
        />
      </svg>
      <div className="hidden md:flex items-center gap-4 text-[11.5px]">
        <div className="text-right">
          <div className="text-text-primary tabular-nums">{a.reach}</div>
          <div className="text-[9.5px] text-text-muted uppercase tracking-wider">reach</div>
        </div>
        <div className="text-right">
          <div className="text-text-primary tabular-nums">{a.eng}</div>
          <div className="text-[9.5px] text-text-muted uppercase tracking-wider">eng</div>
        </div>
      </div>
      <span className={`text-[11px] font-medium tabular-nums ${up ? "text-emerald-400" : "text-brand-400"}`}>
        {a.trend}
      </span>
      <span
        className="grid h-7 w-7 place-items-center rounded-full border border-white/10 text-text-muted group-hover:text-text-primary group-hover:bg-white/[0.06] transition-colors group-hover:border-white/25"
        aria-hidden
      >
        <ArrowUpRight className="h-3 w-3" />
      </span>
    </Link>
  );
}
