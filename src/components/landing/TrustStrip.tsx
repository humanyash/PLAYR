import { motion } from "framer-motion";
import { LOGOS, type Logo } from "@/lib/logos";
import BrandLogo from "../ui/BrandLogo";

type DealStatus = "paid" | "live" | "review" | "due";

interface Deal {
  uni: Logo;
  brand: Logo;
  initials: string;
  athlete: string;
  amount: string;
  status: DealStatus;
  ago: string;
}

const STATUS_META: Record<DealStatus, { label: string; dot: string; ring: string }> = {
  paid: { label: "paid", dot: "#34d399", ring: "rgba(52,211,153,0.35)" },
  live: { label: "live", dot: "#a78bfa", ring: "rgba(167,139,250,0.35)" },
  review: { label: "in review", dot: "#fb923c", ring: "rgba(251,146,60,0.35)" },
  due: { label: "due soon", dot: "#f43f5e", ring: "rgba(244,63,94,0.4)" },
};

const ROW_A: Deal[] = [
  { uni: LOGOS.colorado, brand: LOGOS.nike, initials: "MJ", athlete: "M. Jenkins", amount: "$2,400", status: "paid", ago: "2m" },
  { uni: LOGOS.asu, brand: LOGOS.adidas, initials: "JT", athlete: "J. Taylor", amount: "$1,800", status: "live", ago: "14m" },
  { uni: LOGOS.harvard, brand: LOGOS.new_balance, initials: "LV", athlete: "L. Venturi", amount: "$2,100", status: "paid", ago: "38m" },
  { uni: LOGOS.colorado, brand: LOGOS.puma, initials: "KW", athlete: "K. Williams", amount: "$900", status: "review", ago: "1h" },
  { uni: LOGOS.west_virginia, brand: LOGOS.fila, initials: "RB", athlete: "R. Brown", amount: "$1,350", status: "live", ago: "2h" },
  { uni: LOGOS.asu, brand: LOGOS.asics, initials: "PS", athlete: "P. Shah", amount: "$1,200", status: "paid", ago: "3h" },
  { uni: LOGOS.adams_state, brand: LOGOS.converse, initials: "TN", athlete: "T. Nakamura", amount: "$860", status: "live", ago: "5h" },
  { uni: LOGOS.harvard, brand: LOGOS.yonex, initials: "SC", athlete: "S. Carter", amount: "$980", status: "review", ago: "6h" },
  { uni: LOGOS.asu, brand: LOGOS.puma, initials: "JL", athlete: "J. Lee", amount: "$720", status: "due", ago: "8h" },
];

const ROW_B: Deal[] = [
  { uni: LOGOS.asu, brand: LOGOS.nike, initials: "DR", athlete: "D. Reyes", amount: "$4,200", status: "paid", ago: "12m" },
  { uni: LOGOS.colorado, brand: LOGOS.adidas, initials: "AO", athlete: "A. Osei", amount: "$1,450", status: "review", ago: "45m" },
  { uni: LOGOS.west_virginia, brand: LOGOS.new_balance, initials: "EM", athlete: "E. Meadows", amount: "$1,080", status: "live", ago: "1h" },
  { uni: LOGOS.harvard, brand: LOGOS.fila, initials: "LV", athlete: "L. Venturi", amount: "$1,680", status: "paid", ago: "2h" },
  { uni: LOGOS.colorado, brand: LOGOS.asics, initials: "TN", athlete: "T. Nakamura", amount: "$2,650", status: "paid", ago: "4h" },
  { uni: LOGOS.adams_state, brand: LOGOS.yonex, initials: "AO", athlete: "A. Osei", amount: "$640", status: "review", ago: "5h" },
  { uni: LOGOS.asu, brand: LOGOS.converse, initials: "RB", athlete: "R. Brown", amount: "$820", status: "due", ago: "6h" },
  { uni: LOGOS.colorado, brand: LOGOS.puma, initials: "KW", athlete: "K. Williams", amount: "$1,060", status: "live", ago: "9h" },
];

export default function TrustStrip() {
  return (
    <section className="relative py-16 md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
            Partnerships built on PLAYR
          </div>
          <h3 className="mt-3 font-serif italic text-2xl md:text-3xl text-text-primary">
            Where universities meet the brands that move culture.
          </h3>
          <p className="mx-auto mt-4 max-w-lg text-[13px] text-text-secondary">
            A live pulse of deals flowing through PLAYR — sample cross-section from the closed beta.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-10 md:mt-12 relative group/ticker"
        >
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(124,58,237,0.08), transparent 70%)",
            }}
          />

          <div className="relative">
            <TickerRow deals={ROW_A} direction="left" speed={46} />
            <div className="h-3" />
            <TickerRow deals={ROW_B} direction="right" speed={52} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-text-muted"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            paid
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            live
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            in review
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-coral-500" />
            due soon
          </span>
          <span className="h-1 w-1 rounded-full bg-white/10" />
          <span>5 universities live · 8 founding brand partners · closed beta — Fall 2026</span>
        </motion.div>
      </div>
    </section>
  );
}

function TickerRow({
  deals,
  direction,
  speed,
}: {
  deals: Deal[];
  direction: "left" | "right";
  speed: number;
}) {
  const doubled = [...deals, ...deals];
  const animationClass = direction === "left" ? "animate-marquee" : "animate-marquee-rev";

  return (
    <div className="group relative overflow-hidden mask-fade-x">
      <div
        className={`flex w-max gap-3 ${animationClass} group-hover:[animation-play-state:paused]`}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((deal, i) => (
          <DealPill key={`${deal.initials}-${i}`} deal={deal} />
        ))}
      </div>
    </div>
  );
}

function DealPill({ deal }: { deal: Deal }) {
  const status = STATUS_META[deal.status];
  return (
    <div
      className="group/pill relative shrink-0 rounded-full border border-white/10 bg-ink-900/80 backdrop-blur-xl px-3 py-2 opacity-80 saturate-[0.85] transition-all duration-200 hover:opacity-100 hover:saturate-100 hover:border-white/30 hover:bg-ink-950/95 hover:shadow-[0_0_0_1px_rgba(244,63,94,0.35),0_18px_40px_-18px_rgba(0,0,0,0.8)]"
      style={{ boxShadow: "0 10px 30px -20px rgba(0,0,0,0.6)" }}
    >
      <div className="flex items-center gap-2.5">
        <div className="relative grid h-7 w-10 shrink-0 place-items-center rounded-md border border-white/5 bg-white/[0.02] overflow-hidden">
          <BrandLogo logo={deal.uni} height={18} mono={false} />
        </div>
        <span className="text-[11px] text-text-muted">×</span>
        <div className="relative grid h-7 w-10 shrink-0 place-items-center rounded-md border border-white/5 bg-white/[0.02] overflow-hidden transition-[filter] duration-200 group-hover/pill:brightness-125">
          <BrandLogo logo={deal.brand} height={12} mono />
        </div>

        <span className="mx-1 h-3.5 w-px bg-white/10" />

        <div className="flex items-center gap-2 pr-1">
          <div className="relative grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-brand">
            <div className="absolute inset-[1.5px] rounded-full bg-ink-950 grid place-items-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:bg-ink-900">
              <span className="text-[9px] font-semibold tabular-nums text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
                {deal.initials}
              </span>
            </div>
          </div>
          <span className="text-[11.5px] text-text-primary whitespace-nowrap">{deal.athlete}</span>
          <span className="text-[11.5px] font-semibold text-text-primary whitespace-nowrap tabular-nums">
            {deal.amount}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] text-text-secondary transition-colors group-hover/pill:bg-white/15 group-hover/pill:text-text-primary">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background: status.dot,
                boxShadow: `0 0 6px ${status.ring}`,
              }}
            />
            {status.label}
          </span>
          <span className="text-[10.5px] font-mono text-text-muted transition-colors group-hover/pill:text-text-secondary">
            {deal.ago}
          </span>
        </div>
      </div>
    </div>
  );
}
