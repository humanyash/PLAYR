import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Sparkles, Video, Building2 } from "lucide-react";
import AthleteCard3D, { type UniversityKey } from "./AthleteCard3D";
import PlayerStudioCompact from "./PlayerStudioCompact";
import CommandCenterMock from "./CommandCenterMock";
import { LOGOS } from "@/lib/logos";
import BrandLogo from "../ui/BrandLogo";

interface PillarProps {
  eyebrow: string;
  number: string;
  icon: ReactNode;
  title: string;
  description: string;
  bullets: string[];
  children: ReactNode;
  reverse?: boolean;
  accent: string;
}

function Pillar({ eyebrow, number, icon, title, description, bullets, children, reverse, accent }: PillarProps) {
  return (
    <div className="relative py-16 md:py-24">
      <div
        className={`grid gap-10 md:gap-16 md:grid-cols-2 items-center ${
          reverse ? "md:[&>div:first-child]:order-2" : ""
        }`}
      >
        {/* Motion only on copy column — any Framer transform stays off the 3D card column. */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-3">
            <div
              className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5"
              style={{ color: accent }}
            >
              {icon}
            </div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
              {eyebrow}
            </div>
            <div className="ml-auto text-[11px] font-mono text-text-faint">{number}</div>
          </div>

          <h2 className="mt-5 text-display-md font-semibold tracking-tight text-balance">
            <span className="text-text-primary">{title}</span>
          </h2>

          <p className="mt-5 text-[15px] text-text-secondary leading-relaxed max-w-md">
            {description}
          </p>

          <ul className="mt-8 space-y-3.5">
            {bullets.map((b, i) => (
              <motion.li
                key={b}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="flex items-start gap-3"
              >
                <div
                  className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                  style={{ background: accent }}
                />
                <span className="text-[14px] text-text-secondary leading-relaxed">{b}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <div className="relative flex justify-center">{children}</div>
      </div>
    </div>
  );
}

function UniversityToggle({
  value,
  onChange,
}: {
  value: UniversityKey;
  onChange: (key: UniversityKey) => void;
}) {
  const options: { key: UniversityKey; label: string; logo: typeof LOGOS.colorado }[] = [
    { key: "colorado", label: "Colorado", logo: LOGOS.colorado },
    { key: "asu", label: "ASU", logo: LOGOS.asu },
  ];

  const activeIdx = options.findIndex((o) => o.key === value);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([null, null]);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  // Measure the active button synchronously before paint so the pill starts
  // in the right place with no visible jump / spring-from-zero on mount.
  useLayoutEffect(() => {
    const btn = btnRefs.current[activeIdx];
    if (!btn) return;
    setPill({ x: btn.offsetLeft, w: btn.offsetWidth });
  }, [activeIdx]);

  const SPRING = { type: "spring" as const, stiffness: 400, damping: 32, mass: 0.85 };

  return (
    <div
      role="radiogroup"
      aria-label="University for athlete card preview"
      className="relative inline-flex items-center rounded-full border border-white/10 bg-ink-800/60 p-1 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
    >
      {/* Always-present sliding pill — no mount/unmount, no flicker.
         Render only after first measurement so we never spring from (0,0). */}
      {pill ? (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full border border-white/[0.18] bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
          initial={{ x: pill.x, width: pill.w }}
          animate={{ x: pill.x, width: pill.w }}
          transition={SPRING}
        />
      ) : null}

      {options.map((o, i) => {
        const active = value === o.key;
        return (
          <motion.button
            key={o.key}
            ref={(el) => { btnRefs.current[i] = el as HTMLButtonElement; }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            data-uni-chip={o.key}
            aria-label={`Preview ${o.label} athlete card`}
            onClick={() => onChange(o.key)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault();
              const idx = options.findIndex((x) => x.key === o.key);
              const next =
                e.key === "ArrowRight"
                  ? options[(idx + 1) % options.length]
                  : options[(idx - 1 + options.length) % options.length];
              onChange(next.key);
              (
                e.currentTarget.parentElement?.querySelector(
                  `[data-uni-chip="${next.key}"]`,
                ) as HTMLElement | null
              )?.focus();
            }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 500, damping: 26 }}
            className={`relative z-10 inline-flex cursor-pointer select-none items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand-500/55 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-base)]`}
          >
            {/* Logo — slight scale + opacity punch on activate */}
            <motion.span
              className="grid h-5 w-5 shrink-0 place-items-center"
              animate={{ scale: active ? 1.07 : 1, opacity: active ? 1 : 0.55 }}
              transition={SPRING}
            >
              <BrandLogo logo={o.logo} height={18} mono={false} />
            </motion.span>

            {/* Label — fade in/out */}
            <motion.span
              animate={{ opacity: active ? 1 : 0.5 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
            >
              {o.label}
            </motion.span>
          </motion.button>
        );
      })}
    </div>
  );
}

export default function PillarsSection() {
  const [uni, setUni] = useState<UniversityKey>("colorado");

  return (
    <section id="pillars" className="relative border-t border-white/5">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="text-center pt-20 md:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[11px] uppercase tracking-[0.18em] text-text-muted"
          >
            Three pillars, one system
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 text-display-lg font-semibold text-balance"
          >
            <span className="text-text-primary">Built for</span>{" "}
            <span className="font-serif italic gradient-text">decisions, execution, </span>
            <span className="text-text-primary">and oversight.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-[15px] text-text-secondary"
          >
            Three killer features. No warehouse of half-built tools — only what makes NIL deals actually close.
          </motion.p>
        </div>

        <div className="mt-8 md:mt-16 divide-y divide-white/5">
          <Pillar
            eyebrow="Athlete cards"
            number="01"
            icon={<Sparkles className="h-4 w-4" />}
            title="Pick athletes like you're picking a team."
            description="Not a spreadsheet. Not a lookbook. A decision tool: every card answers 'why this person' and 'what will happen if I pick them.'"
            bullets={[
              "5 attributes that actually matter — reach, engagement, creator skill, reliability, local impact.",
              "Flip for context: why this match, best use case, what to watch out for.",
              "Compare side-by-side. The tool does the thinking — you just decide.",
            ]}
            accent="#F43F5E"
          >
            <div className="flex flex-col items-center gap-5">
              <UniversityToggle value={uni} onChange={setUni} />
              <AthleteCard3D key={uni} university={uni} />
            </div>
          </Pillar>

          <Pillar
            eyebrow="Player Studio"
            number="02"
            icon={<Video className="h-4 w-4" />}
            title="Pro-level editor built for NIL."
            description="Record, trim, cut, merge. Auto-subtitles with compliance baked in. Splash and outro templates per brand partner. Athletes ship; universities stay compliant."
            bullets={[
              "Record, trim, cut, merge — plus multi-clip timeline with thumbnail scrubbing.",
              "Auto-subtitles with the compliance disclosure already baked in.",
              "Splash and outro templates tied to the brand partner on each deal.",
            ]}
            reverse
            accent="#F97316"
          >
            <PlayerStudioCompact />
          </Pillar>

          <Pillar
            eyebrow="Command Center"
            number="03"
            icon={<Building2 className="h-4 w-4" />}
            title="Universities that guide, not gatekeep."
            description="See every deal, every athlete, every risk — in real time. Step in when it matters, stay out of the way when it doesn't."
            bullets={[
              "Live deal health across the roster, with predictive risk flags.",
              "Compliance approvals that don't block the normal flow.",
              "Intervention suggestions, not dead-end blockers.",
            ]}
            accent="#A78BFA"
          >
            <CommandCenterMock />
          </Pillar>
        </div>
      </div>
    </section>
  );
}
