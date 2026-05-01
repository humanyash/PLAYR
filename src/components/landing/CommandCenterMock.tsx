import { motion } from "framer-motion";
import { AlertTriangle, Shield, Activity, TrendingUp, Eye } from "lucide-react";
import { LOGOS } from "@/lib/logos";
import { photoFor } from "@/lib/athletes";
import BrandLogo from "../ui/BrandLogo";

const DEALS = [
  {
    athlete: "Marcus J.",
    initials: "MJ",
    brand: LOGOS.nike,
    status: "On track",
    health: 94,
    tone: "positive",
  },
  {
    athlete: "Kai W.",
    initials: "KW",
    brand: LOGOS.adidas,
    status: "Review needed",
    health: 62,
    tone: "warning",
  },
  {
    athlete: "Priya S.",
    initials: "PS",
    brand: LOGOS.puma,
    status: "Content due 2d",
    health: 81,
    tone: "neutral",
  },
];

export default function CommandCenterMock() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-10 rounded-[40px] bg-gradient-brand-soft blur-3xl opacity-40"
      />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-white/15 shadow-card"
      >
        <div className="relative rounded-[15px] bg-ink-800/80 backdrop-blur-xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5">
            <div className="flex items-center gap-2.5">
              <BrandLogo logo={LOGOS.colorado} height={22} mono={false} />
              <div>
                <div className="text-[12px] text-text-primary">NIL Command Center</div>
                <div className="text-[10px] text-text-muted">Colorado · Live</div>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-text-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
              All systems normal
            </div>
          </div>

          <div className="grid grid-cols-3 gap-0 border-b border-white/5">
            <Stat
              icon={<Activity className="h-3.5 w-3.5" />}
              label="Active deals"
              value="37"
              trend="+4"
              tone="neutral"
            />
            <Stat
              icon={<AlertTriangle className="h-3.5 w-3.5" />}
              label="Flagged"
              value="2"
              trend="-1"
              tone="warning"
              withBorder
            />
            <Stat
              icon={<Shield className="h-3.5 w-3.5" />}
              label="Compliance"
              value="98%"
              trend="+0.3"
              tone="positive"
              withBorder
            />
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between">
              <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted">
                Deal health
              </div>
              <button className="text-[11px] text-text-secondary hover:text-text-primary inline-flex items-center gap-1">
                View all <Eye className="h-3 w-3" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {DEALS.map((deal, i) => (
                <motion.div
                  key={deal.athlete}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5 hover:bg-white/[0.04] transition-colors"
                >
                  <AthleteAvatar initials={deal.initials} />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[12px] text-text-primary truncate">
                        {deal.athlete}
                      </span>
                      <span className="text-[10px] text-text-muted">×</span>
                      <BrandLogo logo={deal.brand} height={10} mono />
                    </div>
                    <div
                      className={`text-[10px] ${
                        deal.tone === "positive"
                          ? "text-green-400"
                          : deal.tone === "warning"
                          ? "text-amber-400"
                          : "text-text-muted"
                      }`}
                    >
                      {deal.status}
                    </div>
                  </div>
                  <HealthBar value={deal.health} tone={deal.tone} />
                </motion.div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-coral-500/20 bg-gradient-to-r from-coral-500/10 to-orange-500/5 p-3">
              <div className="flex items-start gap-2.5">
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gradient-brand">
                  <TrendingUp className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-[11.5px] text-text-primary">
                    Predicted: Kai W. may miss content deadline
                  </div>
                  <div className="mt-0.5 text-[10px] text-text-muted">
                    3 unread messages · Suggest rescheduling
                  </div>
                </div>
                <button className="text-[10px] text-coral-500 hover:text-orange-500 transition-colors">
                  Intervene →
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface StatProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend: string;
  tone: "positive" | "warning" | "neutral";
  withBorder?: boolean;
}

function Stat({ icon, label, value, trend, tone, withBorder }: StatProps) {
  const toneColor =
    tone === "positive" ? "text-green-400" : tone === "warning" ? "text-amber-400" : "text-text-secondary";
  return (
    <div className={`px-4 py-3 ${withBorder ? "border-l border-white/5" : ""}`}>
      <div className="flex items-center gap-1.5 text-text-muted">
        {icon}
        <span className="text-[10px] uppercase tracking-[0.15em]">{label}</span>
      </div>
      <div className="mt-1.5 flex items-baseline gap-1.5">
        <span className="text-[22px] font-semibold text-text-primary tracking-tight">{value}</span>
        <span className={`text-[10px] ${toneColor}`}>{trend}</span>
      </div>
    </div>
  );
}

function AthleteAvatar({ initials }: { initials: string }) {
  const photo = photoFor(initials);
  return (
    <div className="relative h-8 w-8 shrink-0 rounded-full p-[1.5px] bg-gradient-brand overflow-hidden">
      <div className="h-full w-full rounded-full overflow-hidden bg-ink-900 grid place-items-center">
        {photo ? (
          <img
            src={photo}
            alt={initials}
            draggable={false}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          <span className="text-[10px] font-semibold text-text-primary">{initials}</span>
        )}
      </div>
    </div>
  );
}

function HealthBar({ value, tone }: { value: number; tone: string }) {
  const color =
    tone === "positive" ? "bg-green-400" : tone === "warning" ? "bg-amber-400" : "bg-gradient-brand";
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-1 w-14 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute inset-y-0 left-0 rounded-full ${color}`}
        />
      </div>
      <span className="text-[10px] text-text-muted w-6 text-right font-mono">{value}</span>
    </div>
  );
}
