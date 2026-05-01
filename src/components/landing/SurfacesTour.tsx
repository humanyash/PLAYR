import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Target, Building2, User, ArrowUpRight, Check } from "lucide-react";
import { BRANDS, LOGOS } from "@/lib/logos";
import { ATHLETES_BY_INITIALS } from "@/lib/athletes";
import BrandLogo from "../ui/BrandLogo";
import AthleteCard3D from "./AthleteCard3D";

type SurfaceKey = "sponsor" | "university" | "athlete";

const SURFACES: Record<
  SurfaceKey,
  {
    label: string;
    icon: React.ReactNode;
    title: string;
    description: string;
    route: string;
    features: string[];
    accent: string;
  }
> = {
  sponsor: {
    label: "Sponsors",
    icon: <Target className="h-4 w-4" />,
    title: "Run campaigns without running into walls.",
    description:
      "Browse athletes, compare them like they're on a draft board, launch a campaign, review what you get back — pay when it's approved.",
    route: "/sponsor",
    accent: "#F43F5E",
    features: [
      "Athlete discovery with 3D cards",
      "Intelligent matching with explainability",
      "Content review queue",
      "Spend & performance tracking",
    ],
  },
  university: {
    label: "Universities",
    icon: <Building2 className="h-4 w-4" />,
    title: "Own the roster. See every deal.",
    description:
      "Your athletes live inside your system. Approvals, flags, intervention — guided, not gated. Predict risks before they bite.",
    route: "/university",
    accent: "#A78BFA",
    features: [
      "NIL Command Center",
      "Compliance rules & auto-flags",
      "Athlete participation dashboards",
      "Deal health prediction",
    ],
  },
  athlete: {
    label: "Athletes",
    icon: <User className="h-4 w-4" />,
    title: "Create what gets approved. Get paid on time.",
    description:
      "Invited by your school. Guided by Player Studio. Every offer explained, every deadline tracked, every payout traceable.",
    route: "/athlete",
    accent: "#FB923C",
    features: [
      "Ranked opportunities",
      "Player Studio guided creation",
      "Revision & deadline tracking",
      "Earnings & history",
    ],
  },
};

export default function SurfacesTour() {
  const [active, setActive] = useState<SurfaceKey>("sponsor");
  const surface = SURFACES[active];

  return (
    <section className="relative py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="text-center">
          <div className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
            The three surfaces
          </div>
          <h2 className="mt-4 text-display-lg font-semibold text-balance">
            <span className="text-text-primary">One system, </span>
            <span className="font-serif italic gradient-text">three roles.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] text-text-secondary">
            Every surface is tuned for the person using it — but every action flows into the same
            deal record, the same compliance trail, the same audit log.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-ink-800/60 p-1.5 backdrop-blur-xl">
            {(Object.keys(SURFACES) as SurfaceKey[]).map((key) => {
              const s = SURFACES[key];
              const isActive = active === key;
              return (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] transition-colors ${
                    isActive ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="surfacePill"
                      className="absolute inset-0 rounded-full bg-gradient-brand shadow-glow-sm"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{s.icon}</span>
                  <span className="relative z-10">{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.2fr] items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="text-[11px] uppercase tracking-[0.18em]" style={{ color: surface.accent }}>
                For {surface.label}
              </div>
              <h3 className="mt-4 text-display-md font-semibold tracking-tight text-text-primary text-balance">
                {surface.title}
              </h3>
              <p className="mt-4 text-[15px] text-text-secondary leading-relaxed">
                {surface.description}
              </p>

              <ul className="mt-7 space-y-2.5">
                {surface.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <span
                      className="grid h-5 w-5 place-items-center rounded-full shrink-0"
                      style={{ background: `${surface.accent}20`, color: surface.accent }}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span className="text-[13.5px] text-text-secondary">{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={surface.route}
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-[13px] text-text-primary hover:bg-white/10 transition-all group"
              >
                Open {surface.label.toLowerCase().replace(/s$/, "")} surface
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-[-45deg]" />
              </Link>
            </motion.div>
          </AnimatePresence>

          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-8 rounded-[40px] blur-3xl opacity-50"
              style={{
                background: `radial-gradient(circle, ${surface.accent}40, transparent 70%)`,
              }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.98, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <SurfacePreview surface={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function SurfacePreview({ surface }: { surface: SurfaceKey }) {
  return (
    <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-white/15 shadow-card">
      <div className="relative rounded-[15px] bg-ink-800/90 backdrop-blur-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-white/15" />
            <div className="h-2 w-2 rounded-full bg-white/15" />
            <div className="h-2 w-2 rounded-full bg-white/15" />
          </div>
          <div className="text-[11px] text-text-muted font-mono">playr.app/{surface}</div>
          <div className="h-2 w-2 rounded-full bg-coral-500/30" />
        </div>

        {surface === "sponsor" && <SponsorPreview />}
        {surface === "university" && <UniversityPreview />}
        {surface === "athlete" && <AthletePreview />}
      </div>
    </div>
  );
}

function SponsorPreview() {
  return (
    <div className="p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-white/5 border border-white/10">
            <BrandLogo logo={LOGOS.nike} height={12} mono />
          </div>
          <div>
            <div className="text-[12px] text-text-primary">Nike NIL</div>
            <div className="text-[10px] text-text-muted">3 active campaigns</div>
          </div>
        </div>
        <div className="text-[10px] text-text-muted font-mono">Campaign #C-1042</div>
      </div>

      <div className="mt-4 text-[11px] uppercase tracking-[0.15em] text-text-muted">
        Partners on PLAYR
      </div>
      <div className="mt-2 flex items-center gap-1.5 flex-wrap">
        {BRANDS.map((b) => (
          <div
            key={b.id}
            className="grid h-8 w-12 place-items-center rounded-md border border-white/5 bg-white/[0.02]"
            title={b.name}
          >
            <BrandLogo logo={b} height={12} mono={!!b.needsInvert} />
          </div>
        ))}
      </div>

      <div className="mt-4 text-[11px] uppercase tracking-[0.15em] text-text-muted">
        Shortlist
      </div>
      <div className="mt-2.5 -mx-1 flex gap-2 overflow-x-auto pb-1 custom-scroll">
        {(["MJ", "LV", "RB"] as const).map((i) => {
          const a = ATHLETES_BY_INITIALS[i];
          if (!a) return null;
          return (
            <div key={i} className="shrink-0 px-1">
              <AthleteCard3D
                university={a.university}
                athlete={a}
                scale={0.54}
                hideToggle
              />
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.02] p-3">
        <div className="text-[11px] text-text-muted">Content awaiting review</div>
        <div className="mt-2 flex items-center gap-2.5">
          <div className="h-10 w-14 rounded-lg bg-gradient-to-br from-ink-600 to-ink-800 grid place-items-center text-[10px] text-text-muted">
            1:04
          </div>
          <div className="flex-1">
            <div className="text-[12px] text-text-primary">Marcus J. · "First pair story"</div>
            <div className="text-[10px] text-text-muted">Submitted 2h ago</div>
          </div>
          <button className="rounded-full bg-gradient-brand px-3 py-1 text-[10px] text-white">Review</button>
        </div>
      </div>
    </div>
  );
}

function UniversityPreview() {
  return (
    <div className="p-5">
      <div className="flex items-center gap-2">
        <BrandLogo logo={LOGOS.colorado} height={22} mono={false} />
        <div>
          <div className="text-[12px] text-text-primary">Colorado · NIL</div>
          <div className="text-[10px] text-text-muted">Fall 2026 · 47 active athletes</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { v: "37", l: "Active" },
          { v: "2", l: "Flagged" },
          { v: "98%", l: "Compliance" },
        ].map((s) => (
          <div key={s.l} className="rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5">
            <div className="text-[18px] font-semibold text-text-primary">{s.v}</div>
            <div className="text-[10px] text-text-muted mt-0.5">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-coral-500/20 bg-gradient-to-r from-coral-500/10 to-transparent p-3">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-coral-500 animate-pulse" />
          <div className="text-[11px] text-text-primary">Predicted risk on Kai W. × adidas</div>
        </div>
        <div className="mt-1 text-[10px] text-text-muted">Suggest: reschedule deadline · message draft ready</div>
      </div>

      <div className="mt-3 space-y-1.5">
        {[
          { n: "Marcus J.", b: LOGOS.nike, s: "On track" },
          { n: "Kai W.", b: LOGOS.adidas, s: "Needs review" },
          { n: "Priya S.", b: LOGOS.puma, s: "Due 2d" },
        ].map((d) => (
          <div key={d.n} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5">
            <div className="h-5 w-5 rounded-full bg-gradient-brand" />
            <div className="text-[11px] text-text-primary flex-1 truncate">{d.n}</div>
            <BrandLogo logo={d.b} height={10} mono />
            <div className="text-[10px] text-text-muted">{d.s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AthletePreview() {
  return (
    <div className="p-5">
      <div className="flex items-center gap-2.5">
        <div className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-brand">
          <div className="absolute inset-[2px] rounded-full bg-ink-900" />
          <span className="relative text-[11px] font-semibold">MJ</span>
        </div>
        <div>
          <div className="text-[12px] text-text-primary">Marcus Jenkins</div>
          <div className="flex items-center gap-1.5 text-[10px] text-text-muted">
            <BrandLogo logo={LOGOS.colorado} height={10} mono={false} />
            Colorado · WR
          </div>
        </div>
        <div className="ml-auto rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-text-secondary">
          $4,280 YTD
        </div>
      </div>

      <div className="mt-4 text-[11px] uppercase tracking-[0.15em] text-text-muted">
        New opportunities
      </div>
      <div className="mt-2 space-y-2">
        {[
          { b: LOGOS.nike, t: "First pair story — video", m: 94, p: "$1.2k–$2.4k" },
          { b: LOGOS.new_balance, t: "Morning run recap", m: 88, p: "$900–$1.7k" },
          { b: LOGOS.asics, t: "Recovery routine", m: 81, p: "$800–$1.4k" },
          { b: LOGOS.fila, t: "Heritage fit check", m: 76, p: "$600–$900" },
        ].map((o, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.07 }}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5"
          >
            <div className="grid h-8 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] shrink-0">
              <BrandLogo logo={o.b} height={12} mono />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[12px] text-text-primary truncate">{o.t}</div>
              <div className="text-[10px] text-text-muted">{o.p}</div>
            </div>
            <div className="flex items-center gap-1">
              <div className="text-[14px] font-semibold gradient-text">{o.m}</div>
              <span className="text-[9px] text-text-muted">match</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
