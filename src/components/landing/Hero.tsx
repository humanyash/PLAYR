import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Play,
  Sparkles,
  Target,
  User,
} from "lucide-react";
import GradientButton from "../ui/GradientButton";
import GlowOrb from "../ui/GlowOrb";
import { LOGOS } from "@/lib/logos";
import BrandLogo from "../ui/BrandLogo";

interface SurfaceCardProps {
  to: string;
  label: string;
  title: string;
  description: string;
  icon: ReactNode;
  accent: string;
  index: number;
  children: ReactNode;
}

function SurfaceCard({ to, label, title, description, icon, accent, index, children }: SurfaceCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{
        opacity: { duration: 0.8, delay: 0.3 + index * 0.1, ease: [0.22, 1, 0.36, 1] },
        y: { type: "spring", stiffness: 300, damping: 22 },
      }}
      className="group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={to} className="block relative focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 rounded-[28px]">
        <div
          className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-white/15 shadow-card transition-shadow duration-500"
          style={{
            boxShadow: hovered
              ? `0 44px 90px -28px rgba(0,0,0,0.85), 0 18px 48px -24px rgba(0,0,0,0.7), 0 0 0 1px ${accent}22 inset, 0 0 40px -16px ${accent}24`
              : undefined,
          }}
        >
          <div
            className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
            style={{ background: `radial-gradient(circle at 50% 50%, ${accent}55, transparent 70%)` }}
          />
          <div className="relative rounded-[27px] bg-ink-800/80 backdrop-blur-xl p-6 md:p-7 overflow-hidden min-h-[420px] flex flex-col border border-transparent group-hover:border-white/15 transition-colors duration-300">
            <div
              aria-hidden
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-55"
              style={{ background: accent }}
            />
            <div className="absolute inset-0 dot-grid opacity-30 mix-blend-overlay pointer-events-none" />

            <div className="relative z-10 flex items-start justify-between">
              <div
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5"
                style={{ color: accent }}
              >
                {icon}
              </div>
              <div className="text-[11px] uppercase tracking-[0.15em] text-white/55">
                {label}
              </div>
            </div>

            <div className="relative z-10 mt-8 flex-1">
              <h3 className="text-2xl font-semibold tracking-tight text-text-primary">
                {title}
              </h3>
              <p className="mt-2 text-[13.5px] text-text-secondary leading-relaxed">
                {description}
              </p>
              <div className="mt-6">{children}</div>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between">
              <span className="text-[12px] text-text-muted transition-colors duration-300 group-hover:text-text-secondary">
                Open surface
              </span>
              <motion.div
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-white/30 group-hover:bg-white/10"
                style={{ color: accent }}
                animate={hovered ? { x: 4, y: -4, scale: 1.05 } : { x: 0, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 20 }}
              >
                <ArrowUpRight className="h-4 w-4" />
              </motion.div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function BrandChip({ logo }: { logo: typeof LOGOS.nike }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className="relative grid h-9 w-12 place-items-center rounded-lg border border-white/10 bg-white/[0.03] transition-colors hover:border-white/25 hover:bg-white/[0.06]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-1.5 rounded-[12px] opacity-0 blur-md transition-opacity duration-300 group-hover/chip:opacity-60"
        style={{ background: `radial-gradient(circle, ${logo.accent}55, transparent 70%)` }}
      />
      <div className="relative">
        <BrandLogo logo={logo} height={14} mono />
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 hover:opacity-100"
        style={{
          boxShadow: `0 0 0 1px ${logo.accent}30, 0 10px 30px -10px ${logo.accent}60`,
        }}
      />
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const conicRef = useRef<HTMLDivElement>(null);

  // Pointer-driven spotlight: tracks the cursor with a smoothed lerp and
  // updates CSS directly (no React re-renders). Parallax-nudges the conic
  // halo so the whole background feels reactive without being distracting.
  useEffect(() => {
    const section = sectionRef.current;
    const spot = spotlightRef.current;
    const conic = conicRef.current;
    if (!section || !spot || !conic) return;

    let raf = 0;
    let tx = 50;
    let ty = 35;
    let cx = 50;
    let cy = 35;
    let targetOpacity = 0;
    let currOpacity = 0;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      currOpacity += (targetOpacity - currOpacity) * 0.09;
      spot.style.background = `radial-gradient(circle 620px at ${cx}% ${cy}%, rgba(249,115,22,0.22), rgba(220,38,38,0.14) 25%, rgba(124,58,237,0.10) 55%, transparent 72%)`;
      spot.style.opacity = String(currOpacity);
      const px = (cx - 50) * 0.06;
      const py = (cy - 50) * 0.06;
      conic.style.transform = `translate(calc(-50% + ${px}px), ${py}px)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width) * 100;
      ty = ((e.clientY - rect.top) / rect.height) * 100;
      targetOpacity = 1;
    };
    const onLeave = () => {
      targetOpacity = 0;
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative pt-28 md:pt-32 pb-16 overflow-hidden group/hero"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <GlowOrb className="left-[5%] top-[10%]" size={520} color="#DC2626" blur={120} />
        <GlowOrb className="right-[5%] top-[5%]" size={600} color="#F97316" blur={140} delay={2} />
        <GlowOrb className="left-[30%] top-[40%]" size={420} color="#FBBF24" blur={130} delay={4} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(220,38,38,0.28),transparent_58%)]" />

        {/* Aesthetic gradient wash — crimson → amber → violet */}
        <div
          className="absolute inset-0 opacity-80 dark:opacity-65 mix-blend-screen"
          style={{
            background:
              "linear-gradient(140deg, rgba(153,27,27,0.18) 0%, rgba(249,115,22,0.12) 35%, transparent 55%, rgba(124,58,237,0.14) 85%, rgba(251,191,36,0.10) 100%)",
          }}
        />

        {/* Iridescent conic halo — gently parallaxes with the cursor */}
        <div
          ref={conicRef}
          className="absolute left-1/2 top-[-20%] h-[620px] w-[1200px] opacity-[0.22] blur-3xl will-change-transform"
          style={{
            transform: "translate(-50%, 0)",
            background:
              "conic-gradient(from 210deg at 50% 50%, rgba(220,38,38,0.55), rgba(249,115,22,0.45), rgba(251,191,36,0.4), rgba(124,58,237,0.45), rgba(220,38,38,0.55))",
          }}
        />

        {/* Interactive cursor spotlight — fades in on hover, lerps with mouse */}
        <div
          ref={spotlightRef}
          className="absolute inset-0 mix-blend-screen pointer-events-none will-change-[opacity,background]"
          style={{
            opacity: 0,
            transition: "opacity 300ms ease",
          }}
        />

        {/* Ultra-subtle sheen */}
        <div
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, rgba(255,255,255,0.55) 0 1px, transparent 1px 3px)",
          }}
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] pl-1.5 pr-4 py-1.5 backdrop-blur-xl">
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-brand px-2.5 py-0.5 text-[11px] font-medium text-white">
              <Sparkles className="h-3 w-3" />
              New
            </span>
            <span className="text-[12px] text-text-secondary">
              PLAYR 1.0 — universities now in closed beta
            </span>
            <ArrowRight className="h-3 w-3 text-text-muted" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 text-center text-display-xl font-semibold text-balance"
        >
          <span className="block text-text-primary">The NIL platform</span>
          <span className="block">
            <span className="font-serif italic gradient-text">universities</span>
            <span className="text-text-primary"> actually trust.</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-center text-[15px] md:text-base text-text-secondary leading-relaxed text-balance"
        >
          PLAYR is where brands pick athletes with confidence, athletes deliver content reliably,
          and universities actively guide every deal from campaign to payout — all on one system.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <GradientButton size="lg" iconRight={<ArrowRight className="h-4 w-4" />}>
            Request university access
          </GradientButton>
          <GradientButton
            size="lg"
            variant="ghost"
            icon={<Play className="h-4 w-4" />}
          >
            Watch 60-sec demo
          </GradientButton>
        </motion.div>

        <div className="mt-14 md:mt-20 grid gap-5 md:grid-cols-3">
          <SurfaceCard
            to="/sponsor"
            label="For Sponsors"
            title="Pick athletes, confidently."
            description="Browse a roster of FIFA-style athlete cards, compare side-by-side, and launch campaigns with built-in reliability signals."
            icon={<Target className="h-[18px] w-[18px]" strokeWidth={1.75} />}
            accent="#F43F5E"
            index={0}
          >
            <div className="flex items-center gap-2">
              {[LOGOS.nike, LOGOS.adidas, LOGOS.puma].map((b) => (
                <BrandChip key={b.id} logo={b} />
              ))}
              <div className="text-[11px] text-text-muted pl-1">+ agencies</div>
            </div>
          </SurfaceCard>

          <SurfaceCard
            to="/university"
            label="For Universities"
            title="Oversee every deal."
            description="Run compliance, push opportunities, and predict deal health from one command center your roster lives inside."
            icon={<Building2 className="h-[18px] w-[18px]" strokeWidth={1.75} />}
            accent="#A78BFA"
            index={1}
          >
            <div className="flex items-center gap-2">
              {[LOGOS.colorado, LOGOS.asu].map((u) => (
                <motion.div
                  key={u.id}
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  className="grid h-12 w-12 place-items-center rounded-lg border border-white/10 bg-white/[0.03] transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <BrandLogo logo={u} height={28} mono={false} />
                </motion.div>
              ))}
              <div className="text-[11px] text-text-muted pl-1">+ 2 more</div>
            </div>
          </SurfaceCard>

          <SurfaceCard
            to="/athlete"
            label="For Athletes"
            title="Create what gets paid."
            description="Invited by your school, guided by Player Studio. Record, submit, get approved, get paid — without the guesswork."
            icon={<User className="h-[18px] w-[18px]" strokeWidth={1.75} />}
            accent="#FB923C"
            index={2}
          >
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.06 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="relative grid h-12 w-12 place-items-center rounded-full bg-gradient-brand"
              >
                <span
                  aria-hidden
                  className="absolute -inset-[2px] rounded-full pointer-events-none"
                  style={{
                    boxShadow:
                      "0 0 0 1px rgba(207,184,124,0.35), 0 0 10px 1px rgba(207,184,124,0.22)",
                  }}
                />
                <div className="absolute inset-[2px] rounded-full grid place-items-center text-[15px] font-semibold border border-black/15 bg-ink-950 text-white dark:bg-[var(--bg-card-strong)] dark:text-text-primary dark:border-[var(--border-subtle)]">
                  MJ
                </div>
              </motion.div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] text-text-primary truncate">Marcus J. — WR</div>
                <div className="flex items-center gap-1.5 text-[11px] text-text-muted">
                  <BrandLogo logo={LOGOS.colorado} height={14} mono={false} />
                  Colorado • 2 offers
                </div>
              </div>
            </div>
          </SurfaceCard>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-10 flex items-center justify-center gap-2 text-[12px] text-text-muted"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-gradient-brand animate-pulse" />
          Live demo: click any card to open its surface
        </motion.div>
      </div>
    </section>
  );
}
