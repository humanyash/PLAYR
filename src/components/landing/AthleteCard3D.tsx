import { useEffect, useState } from "react";
import type { MouseEvent, CSSProperties, WheelEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookmarkPlus, Check, ArrowUpRight, TrendingUp, Users, MousePointerClick, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

const MotionLink = motion.create(Link);
import { LOGOS, type Logo } from "@/lib/logos";
import {
  DEFAULT_ATHLETES as ATHLETE_DATA_DEFAULTS,
  type AthleteData,
  type UniversityKey,
} from "@/lib/athletes";
import BrandLogo from "../ui/BrandLogo";

export type { UniversityKey, AthleteData };

export interface UniTheme {
  cardA: string;
  cardB: string;
  ink: string;
  text: string;
  textSoft: string;
  subtleText: string;
  pulse: string;
  overlayA: string;
  overlayB: string;
  accent: string;
  accentSoft: string;
  backBase: string;
  bodyText: string;
  mutedText: string;
  logo: Logo;
  portraitSkin: string;
  portraitJersey: string;
  portraitStripe: string;
  portraitBg: string;
}

export const THEMES: Record<UniversityKey, UniTheme> = {
  colorado: {
    cardA: "#CFB87C",
    cardB: "#000000",
    ink: "#0B0817",
    text: "#FFF4CE",
    textSoft: "#CFB87C",
    subtleText: "rgba(255,244,206,0.78)",
    pulse: "#CFB87C",
    overlayA: "rgba(207,184,124,0.38)",
    overlayB: "rgba(0,0,0,0.4)",
    accent: "#CFB87C",
    accentSoft: "#3a2e12",
    backBase: "linear-gradient(145deg, #1a1608 0%, #0B0817 55%, #0B0817 100%)",
    bodyText: "rgba(255,244,206,0.92)",
    mutedText: "rgba(207,184,124,0.78)",
    logo: LOGOS.colorado,
    portraitSkin: "#E8C7A8",
    portraitJersey: "#000000",
    portraitStripe: "#CFB87C",
    portraitBg: "#0a0a0a",
  },
  asu: {
    cardA: "#8C1D40",
    cardB: "#FFC627",
    ink: "#0B0817",
    text: "#FFFFFF",
    textSoft: "#FFE9A8",
    subtleText: "#FFFFFF",
    pulse: "#FFC627",
    overlayA: "rgba(140,29,64,0.5)",
    overlayB: "rgba(255,198,39,0.3)",
    accent: "#FFC627",
    accentSoft: "#5a1429",
    backBase: "linear-gradient(145deg, #2a0d18 0%, #0B0817 55%, #0B0817 100%)",
    bodyText: "rgba(255,255,255,0.95)",
    mutedText: "rgba(255,255,255,0.75)",
    logo: LOGOS.asu,
    portraitSkin: "#D4A378",
    portraitJersey: "#8C1D40",
    portraitStripe: "#FFC627",
    portraitBg: "#1a0810",
  },
  harvard: {
    cardA: "#A51C30",
    cardB: "#1A0A0F",
    ink: "#0B0817",
    text: "#FBE5E9",
    textSoft: "#F5A3AE",
    subtleText: "rgba(251,229,233,0.8)",
    pulse: "#A51C30",
    overlayA: "rgba(165,28,48,0.45)",
    overlayB: "rgba(0,0,0,0.45)",
    accent: "#E63B55",
    accentSoft: "#3b0b14",
    backBase: "linear-gradient(145deg, #1c0810 0%, #0B0817 55%, #0B0817 100%)",
    bodyText: "rgba(251,229,233,0.92)",
    mutedText: "rgba(245,163,174,0.78)",
    logo: LOGOS.harvard,
    portraitSkin: "#E8C7A8",
    portraitJersey: "#A51C30",
    portraitStripe: "#FBE5E9",
    portraitBg: "#150507",
  },
  west_virginia: {
    cardA: "#EAAA00",
    cardB: "#002855",
    ink: "#0B0817",
    text: "#FFF4D1",
    textSoft: "#EAAA00",
    subtleText: "rgba(255,244,209,0.82)",
    pulse: "#EAAA00",
    overlayA: "rgba(234,170,0,0.38)",
    overlayB: "rgba(0,40,85,0.45)",
    accent: "#EAAA00",
    accentSoft: "#002855",
    backBase: "linear-gradient(145deg, #0a1a2e 0%, #0B0817 55%, #0B0817 100%)",
    bodyText: "rgba(255,244,209,0.92)",
    mutedText: "rgba(234,170,0,0.78)",
    logo: LOGOS.west_virginia,
    portraitSkin: "#E8C7A8",
    portraitJersey: "#002855",
    portraitStripe: "#EAAA00",
    portraitBg: "#081828",
  },
  adams_state: {
    cardA: "#3C8A2E",
    cardB: "#0B1E07",
    ink: "#0B0817",
    text: "#E4F4DC",
    textSoft: "#9FD98C",
    subtleText: "rgba(228,244,220,0.8)",
    pulse: "#4FB03B",
    overlayA: "rgba(60,138,46,0.45)",
    overlayB: "rgba(11,30,7,0.45)",
    accent: "#6FC65A",
    accentSoft: "#13320D",
    backBase: "linear-gradient(145deg, #0f2409 0%, #0B0817 55%, #0B0817 100%)",
    bodyText: "rgba(228,244,220,0.92)",
    mutedText: "rgba(159,217,140,0.78)",
    logo: LOGOS.adams_state,
    portraitSkin: "#E8C7A8",
    portraitJersey: "#3C8A2E",
    portraitStripe: "#E4F4DC",
    portraitBg: "#0c1c07",
  },
};

export const DEFAULT_ATHLETES = ATHLETE_DATA_DEFAULTS;

export interface RosterSummary {
  healthScore?: number;
  activeDeals?: number;
  lastSponsor?: Logo;
  complianceNote?: string;
  rateTypical?: string;
  pastDealsCount?: number;
  note?: string;
  /** When present, replaces the primary CTA on the back face ("Open record" etc.) */
  primaryLabel?: string;
  /** When true, hides the secondary shortlist/save button on the roster back face. */
  hideShortlist?: boolean;
  /** Called when the primary back-face CTA is clicked (e.g. navigate to record page). */
  onPrimaryAction?: () => void;
  /** Optional second action button rendered below the CTA row. */
  secondaryAction?: { label: string; onClick: () => void };
}

interface AthleteCard3DProps {
  university: UniversityKey;
  athlete?: AthleteData;
  /** 1.0 renders 280×440; values <1 scale down proportionally. */
  scale?: number;
  /** Hide the bottom toggle pill. Useful inside small tiles. */
  hideToggle?: boolean;
  /** If provided, the back face renders a roster summary instead of the match-context layout. */
  rosterInfo?: RosterSummary;
  /** External shortlist state — when provided, overrides internal toggle state. */
  isShortlisted?: boolean;
  /** External shortlist handler — when provided, replaces the internal toggle-then-reset behaviour. */
  onShortlistExternal?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const HINT_SESSION_KEY = "playr:card-flip-hint:dismissed";

export default function AthleteCard3D({
  university,
  athlete,
  scale = 1,
  hideToggle = false,
  rosterInfo,
  isShortlisted,
  onShortlistExternal,
}: AthleteCard3DProps) {
  const [flipped, setFlipped] = useState(false);
  const [shortlistedInternal, setShortlistedInternal] = useState(false);
  const shortlisted = isShortlisted !== undefined ? isShortlisted : shortlistedInternal;
  const [hintVisible, setHintVisible] = useState(false);
  /** Degrees — subtle pointer tilt when the front face is showing */
  const [hoverTilt, setHoverTilt] = useState({ rx: 0, ry: 0 });
  const [pointerOver, setPointerOver] = useState(false);
  /** Normalised 0..1 cursor position inside the card — used for specular sheen */
  const [pointerPct, setPointerPct] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (window.sessionStorage.getItem(HINT_SESSION_KEY)) return;
    } catch {
      return;
    }
    setHintVisible(true);
    const timeout = window.setTimeout(() => {
      setHintVisible(false);
      try {
        window.sessionStorage.setItem(HINT_SESSION_KEY, "1");
      } catch {
        // ignore
      }
    }, 2400);
    return () => window.clearTimeout(timeout);
  }, []);

  const handleCardClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("a")) return;
    if (target.closest("[data-card-scroll]")) return;
    if (hintVisible) {
      setHintVisible(false);
      try {
        window.sessionStorage.setItem(HINT_SESSION_KEY, "1");
      } catch {
        // ignore
      }
    }
    setHoverTilt({ rx: 0, ry: 0 });
    setFlipped((v) => !v);
  };

  const maxTiltDeg = 3;
  const maxLift = 8;

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (flipped) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const nx = Math.max(0, Math.min(1, px));
    const ny = Math.max(0, Math.min(1, py));
    const ry = (nx - 0.5) * 2 * maxTiltDeg;
    const rx = (0.5 - ny) * 2 * maxTiltDeg;
    setHoverTilt({ rx, ry });
    setPointerPct({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setPointerOver(false);
    setHoverTilt({ rx: 0, ry: 0 });
    setPointerPct({ x: 0.5, y: 0.5 });
  };

  const theme = THEMES[university];
  const data = athlete ?? DEFAULT_ATHLETES[university];

  const cssVars: CSSProperties = {
    // @ts-expect-error custom props
    "--card-a": theme.cardA,
    "--card-b": theme.cardB,
    "--card-text": theme.text,
    "--card-text-soft": theme.textSoft,
    "--card-accent": theme.accent,
    "--card-accent-soft": theme.accentSoft,
    "--card-pulse": theme.pulse,
    "--card-overlay-a": theme.overlayA,
    "--card-overlay-b": theme.overlayB,
    "--scroll-thumb": `${theme.accent}66`,
  };

  const handleShortlist = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (onShortlistExternal) {
      onShortlistExternal(e);
    } else {
      setShortlistedInternal(true);
      window.setTimeout(() => setShortlistedInternal(false), 2200);
    }
  };

  const scaled = scale !== 1;
  const frameStyle: CSSProperties = scaled
    ? { width: 280 * scale, height: 440 * scale }
    : { width: 280, height: 440 };

  const innerWrap: CSSProperties = scaled
    ? {
        width: 280,
        height: 440,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        transformStyle: "preserve-3d",
      }
    : { width: 280, height: 440 };

  const ScaleFrame = ({ children }: { children: React.ReactNode }) =>
    scaled ? (
      <div className="relative" style={frameStyle}>
        <div className="absolute top-0 left-0" style={innerWrap}>
          {children}
        </div>
      </div>
    ) : (
      <>{children}</>
    );

  const liftZ = flipped ? 0 : pointerOver ? maxLift : 0;
  const tiltX = flipped ? 0 : hoverTilt.rx;
  const rotateY = flipped ? 180 : hoverTilt.ry;
  const hoverScale = pointerOver && !flipped ? 1.022 : 1;
  const cardFlipTransform = `scale(${hoverScale}) translateZ(${liftZ}px) rotateX(${tiltX}deg) rotateY(${rotateY}deg)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full flex flex-col items-center"
      style={cssVars}
    >
      <ScaleFrame>
      <div
        onClick={handleCardClick}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setPointerOver(true)}
        onPointerLeave={handlePointerLeave}
        className={`relative ${flipped ? "cursor-default" : "cursor-pointer"}`}
        style={{
          width: 280,
          height: 440,
          perspective: "960px",
          WebkitPerspective: 960,
          perspectiveOrigin: "50% 50%",
        }}
      >
        {/* Single 3D plane: Y-flip + subtle hover (reference: smooth ease-in-out ~0.7s, strong perspective). */}
        <div
          className="group relative h-full w-full rounded-[24px]"
          style={{
            transformStyle: "preserve-3d",
            WebkitTransformStyle: "preserve-3d",
            transformOrigin: "center center",
            transition:
              "transform 0.65s cubic-bezier(0.34, 1.08, 0.64, 1), box-shadow 0.4s ease",
            transform: cardFlipTransform,
            boxShadow: flipped
              ? "0 22px 52px -20px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06)"
              : pointerOver
                ? `0 40px 80px -18px rgba(0,0,0,0.7), 0 0 0 1px ${theme.accent}55, 0 24px 56px -22px ${theme.accent}60`
                : "0 18px 42px -22px rgba(0,0,0,0.48), 0 0 0 1px rgba(255,255,255,0.06)",
            willChange: "transform",
          }}
        >
          {/* Front face */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              pointerEvents: flipped ? "none" : "auto",
              transform: "translateZ(6px)",
            }}
          >
            <CardFront
              theme={theme}
              data={data}
              pointerOver={pointerOver && !flipped}
              pointerPct={pointerPct}
            />
          </div>

          {/* Back face */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg) translateZ(6px)",
              pointerEvents: flipped ? "auto" : "none",
            }}
          >
            <CardBack
              theme={theme}
              data={data}
              rosterInfo={rosterInfo}
              onShortlist={handleShortlist}
              shortlisted={shortlisted}
              onFlipBack={(e) => {
                e.stopPropagation();
                setHoverTilt({ rx: 0, ry: 0 });
                setFlipped(false);
              }}
            />
          </div>
        </div>

        <AnimatePresence>
          {shortlisted && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full border bg-ink-950/95 backdrop-blur-xl px-3 py-1.5 text-[11px] font-medium shadow-card z-10"
              style={{
                borderColor: `${theme.accent}66`,
                color: theme.accent,
              }}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
              Added to shortlist
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!hideToggle && hintVisible && !flipped && (
            <motion.div
              aria-hidden
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.3 }}
              className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center z-10"
            >
              <span
                className="inline-flex items-center gap-1.5 rounded-full border bg-ink-950/85 backdrop-blur-xl px-2.5 py-1 text-[10.5px] font-medium shadow-card"
                style={{
                  borderColor: `${theme.accent}55`,
                  color: theme.text,
                }}
              >
                <MousePointerClick className="h-3 w-3" style={{ color: theme.accent }} />
                Click to flip
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </ScaleFrame>
    </motion.div>
  );
}

function PlayerPortrait({ theme, number }: { theme: UniTheme; number: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden
    >
      <defs>
        <radialGradient id={`portrait-bg-${theme.cardA}`} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor={theme.cardA} stopOpacity="0.55" />
          <stop offset="55%" stopColor={theme.portraitBg} stopOpacity="1" />
          <stop offset="100%" stopColor="#050309" stopOpacity="1" />
        </radialGradient>
        <linearGradient id={`portrait-jersey-${theme.cardA}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={theme.portraitJersey} stopOpacity="0.95" />
          <stop offset="100%" stopColor={theme.portraitJersey} stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={`portrait-skin-${theme.cardA}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={theme.portraitSkin} stopOpacity="0.95" />
          <stop offset="100%" stopColor={theme.portraitSkin} stopOpacity="0.65" />
        </linearGradient>
      </defs>

      <rect width="200" height="200" fill={`url(#portrait-bg-${theme.cardA})`} />

      <g opacity="0.09" stroke={theme.cardA} strokeWidth="1" fill="none">
        <circle cx="100" cy="100" r="55" />
        <circle cx="100" cy="100" r="75" />
        <circle cx="100" cy="100" r="95" />
      </g>

      <g>
        <path
          d={`M 36 200
             C 36 160 66 140 100 140
             C 134 140 164 160 164 200
             Z`}
          fill={`url(#portrait-jersey-${theme.cardA})`}
        />
        <path
          d={`M 100 140
             L 100 200`}
          stroke={theme.portraitStripe}
          strokeWidth="3"
          strokeOpacity="0.55"
        />
        <circle cx="100" cy="170" r="14" fill={theme.cardA} fillOpacity="0.18" />
        <text
          x="100"
          y="175"
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill={theme.portraitStripe}
          fontFamily="'Inter', sans-serif"
          opacity="0.95"
        >
          {number}
        </text>

        <path
          d={`M 74 138
             C 70 128 72 118 78 112
             L 122 112
             C 128 118 130 128 126 138 Z`}
          fill={`url(#portrait-skin-${theme.cardA})`}
        />

        <ellipse
          cx="100"
          cy="93"
          rx="24"
          ry="28"
          fill={`url(#portrait-skin-${theme.cardA})`}
        />
        <path
          d={`M 78 78
             C 80 62 94 58 100 58
             C 106 58 120 62 122 78
             L 122 90
             C 118 82 110 78 100 78
             C 90 78 82 82 78 90 Z`}
          fill="#0a0a0a"
          opacity="0.72"
        />
      </g>

      <rect
        x="0"
        y="150"
        width="200"
        height="50"
        fill="#000"
        opacity="0.35"
      />
      <rect width="200" height="200" fill="#000" opacity="0.08" />
      <g opacity="0.12">
        <rect width="200" height="200" fill="#fff" style={{ mixBlendMode: "overlay" }} />
      </g>
    </svg>
  );
}

function CardFront({
  theme,
  data,
  pointerOver,
  pointerPct,
}: {
  theme: UniTheme;
  data: AthleteData;
  pointerOver: boolean;
  pointerPct: { x: number; y: number };
}) {
  return (
    <div
      className="relative h-full w-full rounded-[24px] p-[1.5px]"
      style={{
        background: `linear-gradient(135deg, ${theme.cardA} 0%, rgba(255,255,255,0.08) 40%, ${theme.cardB} 100%)`,
      }}
    >
      <div
        className="relative h-full w-full rounded-[22px] overflow-hidden flex flex-col"
        style={{
          background: `linear-gradient(160deg, ${theme.cardA}22 0%, ${theme.ink} 42%, ${theme.ink} 100%)`,
        }}
      >
        {/* Specular sheen — radial light that tracks the cursor for a premium,
           metallic feel (NBA TopShot / Apple TV card technique). */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{
            opacity: pointerOver ? 1 : 0,
            background: `radial-gradient(circle at ${pointerPct.x * 100}% ${pointerPct.y * 100}%, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 30%, transparent 55%)`,
            mixBlendMode: "overlay",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-80 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 30% 20%, ${theme.overlayA}, transparent 60%), radial-gradient(circle at 80% 100%, ${theme.overlayB}, transparent 55%)`,
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 mix-blend-overlay opacity-[0.12] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, rgba(255,255,255,0.55) 0 1px, transparent 1px 12px)",
          }}
        />

        <div className="relative px-5 pt-5 flex items-start justify-between">
          <div>
            <div
              className="text-[44px] font-bold leading-none tracking-tight"
              style={{
                background: `linear-gradient(135deg, #ffffff 0%, ${theme.text} 55%, ${theme.textSoft} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {data.overall}
            </div>
            <div
              className="mt-0.5 text-[10px] uppercase tracking-[0.25em] font-medium"
              style={{ color: theme.text }}
            >
              {data.positionShort}
            </div>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-lg border border-white/10 bg-black/30 backdrop-blur-xl">
            <BrandLogo logo={theme.logo} height={36} mono={false} />
          </div>
        </div>

        <div className="relative px-5 mt-3">
          <div
            className="relative mx-auto h-40 w-36 rounded-2xl overflow-hidden"
            style={{ border: `1px solid ${theme.cardA}33` }}
          >
            {data.photo ? (
              <>
                <img
                  src={data.photo}
                  alt={data.name}
                  draggable={false}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover select-none"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none mix-blend-color"
                  style={{
                    background: `linear-gradient(155deg, ${theme.cardA}40 0%, transparent 55%, ${theme.cardB}40 100%)`,
                  }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `linear-gradient(180deg, rgba(0,0,0,0.15) 0%, transparent 35%, ${theme.ink}99 100%)`,
                  }}
                />
              </>
            ) : (
              <PlayerPortrait theme={theme} number={data.number} />
            )}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `linear-gradient(180deg, transparent 40%, ${theme.cardB}66 100%)`,
              }}
            />
            <span
              className="absolute top-1.5 right-1.5 inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-bold font-mono shadow-sm"
              style={{
                background: theme.cardA,
                color: theme.cardB,
              }}
            >
              #{data.number}
            </span>
            <div className="absolute bottom-1.5 left-1.5 right-1.5 flex items-center justify-between">
              <span
                className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8.5px] font-mono"
                style={{
                  background: "rgba(0,0,0,0.6)",
                  color: theme.text,
                  backdropFilter: "blur(4px)",
                }}
              >
                <span
                  className="h-1 w-1 rounded-full"
                  style={{ background: theme.pulse }}
                />
                LIVE
              </span>
              <span
                className="rounded-full px-1.5 py-0.5 text-[8.5px] font-mono"
                style={{
                  background: "rgba(0,0,0,0.6)",
                  color: theme.textSoft,
                  backdropFilter: "blur(4px)",
                }}
              >
                {data.initials}
              </span>
            </div>
          </div>
        </div>

        <div className="relative px-5 mt-3 text-center">
          <div
            className="text-[17px] font-semibold tracking-tight"
            style={{ color: theme.text }}
          >
            {data.name}
          </div>
          <div
            className="text-[11px] mt-0.5"
            style={{ color: theme.subtleText }}
          >
            {data.position} · {data.year} · {data.stat}
          </div>
        </div>

        <div className="relative px-5 mt-2.5 grid grid-cols-5 gap-1.5">
          {data.attributes.map((attr) => (
            <div key={attr.label} className="flex flex-col items-center">
              <div
                className="text-[16px] font-semibold leading-none"
                style={{
                  background: `linear-gradient(135deg, #ffffff 0%, ${theme.text} 55%, ${theme.textSoft} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {attr.value}
              </div>
              <div
                className="mt-1 text-[8px] uppercase tracking-wider font-medium"
                style={{ color: theme.subtleText }}
              >
                {attr.label}
              </div>
            </div>
          ))}
        </div>

        <div
          className="relative mt-auto px-5 pb-3 pt-3 flex items-center justify-between text-[10px] font-mono"
          style={{ color: theme.subtleText, opacity: 0.7 }}
        >
          <span>PLAYR · 2026</span>
          <span>#{data.number}</span>
        </div>
      </div>
    </div>
  );
}

function CornerFold({
  theme,
  onFlipBack,
}: {
  theme: UniTheme;
  onFlipBack: (e: MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      type="button"
      onClick={onFlipBack}
      aria-label="Flip back to card front"
      className="group absolute top-0 left-0 z-30 h-12 w-12 overflow-hidden focus:outline-none"
    >
      <span
        aria-hidden
        className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-[1.18] group-active:scale-[1.08] origin-top-left"
        style={{
          clipPath: "polygon(0 0, 100% 0, 0 100%)",
          background: `linear-gradient(135deg, ${theme.cardA}dd 0%, ${theme.cardB}dd 100%)`,
          boxShadow: `inset -1px -1px 0 ${theme.accent}66`,
        }}
      />
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          clipPath: "polygon(0 100%, 100% 0, 0 0)",
          background:
            "linear-gradient(135deg, transparent 49%, rgba(0,0,0,0.55) 50%, transparent 58%)",
          opacity: 0.9,
        }}
      />
      <ChevronLeft
        className="relative z-10 h-3 w-3 translate-x-[7px] translate-y-[7px] transition-transform duration-300 group-hover:-translate-x-[1px] group-hover:-translate-y-[1px]"
        style={{ color: theme.text }}
      />
    </button>
  );
}

function CardBack({
  theme,
  data,
  onShortlist,
  shortlisted,
  onFlipBack,
  rosterInfo,
}: {
  theme: UniTheme;
  data: AthleteData;
  onShortlist: (e: MouseEvent<HTMLButtonElement>) => void;
  shortlisted: boolean;
  onFlipBack: (e: MouseEvent<HTMLButtonElement>) => void;
  rosterInfo?: RosterSummary;
}) {
  const stopWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  return (
    <div
      className="relative h-full w-full rounded-[24px] p-[1.5px]"
      style={{
        background: `linear-gradient(135deg, rgba(255,255,255,0.25), ${theme.cardA}55, ${theme.cardB}55)`,
      }}
    >
      <div
        className="relative h-full w-full rounded-[22px] overflow-hidden flex flex-col"
        style={{ background: theme.backBase }}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 70% 30%, ${theme.cardA}44, transparent 60%), radial-gradient(circle at 20% 90%, ${theme.cardB}44, transparent 60%)`,
          }}
        />

        <CornerFold theme={theme} onFlipBack={onFlipBack} />

        {rosterInfo ? (
          <RosterBack
            theme={theme}
            data={data}
            rosterInfo={rosterInfo}
            onShortlist={onShortlist}
            shortlisted={shortlisted}
            stopWheel={stopWheel}
          />
        ) : (
        <>
        <div className="relative flex items-center justify-between px-5 pt-5">
          <div
            className="text-[10px] uppercase tracking-[0.2em] font-medium"
            style={{ color: theme.mutedText }}
          >
            Match context
          </div>
          <div
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px]"
            style={{
              borderWidth: 1,
              borderColor: `${theme.accent}55`,
              backgroundColor: `${theme.accent}15`,
              color: theme.accent,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: theme.pulse }}
            />
            {data.matchLabel}
          </div>
        </div>

        <div
          data-card-scroll
          onWheel={stopWheel}
          style={{ overscrollBehavior: "contain" }}
          className="relative flex-1 min-h-0 overflow-y-auto custom-scroll px-5 py-4"
        >
          <div>
            <div
              className="text-[11px] uppercase tracking-[0.15em] font-medium"
              style={{ color: theme.accent }}
            >
              Why this match
            </div>
            <ul className="mt-2 space-y-2 text-[12.5px]">
              {data.reasons.map((r) => (
                <li key={r} className="flex gap-2" style={{ color: theme.bodyText }}>
                  <span style={{ color: theme.accent }}>—</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <div
              className="text-[11px] uppercase tracking-[0.15em] font-medium flex items-center gap-1.5"
              style={{ color: theme.textSoft }}
            >
              <Users className="h-3 w-3" />
              Audience
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {data.audience.map((a) => (
                <div
                  key={a.label}
                  className="rounded-lg border px-2.5 py-1.5"
                  style={{
                    borderColor: "rgba(255,255,255,0.1)",
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
                  <div
                    className="text-[9.5px] uppercase tracking-[0.12em]"
                    style={{ color: theme.mutedText }}
                  >
                    {a.label}
                  </div>
                  <div
                    className="mt-0.5 text-[12.5px] font-semibold"
                    style={{ color: theme.text }}
                  >
                    {a.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div
              className="text-[11px] uppercase tracking-[0.15em] font-medium flex items-center gap-1.5"
              style={{ color: theme.textSoft }}
            >
              <TrendingUp className="h-3 w-3" />
              Past deals
            </div>
            <div className="mt-2 space-y-1.5">
              {data.pastDeals.map((d) => (
                <div
                  key={d.title}
                  className="flex items-center gap-2 rounded-lg border px-2.5 py-1.5"
                  style={{
                    borderColor: "rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.02)",
                  }}
                >
                  <div
                    className="grid h-6 w-9 shrink-0 place-items-center rounded-md border"
                    style={{
                      borderColor: "rgba(255,255,255,0.08)",
                      background: "rgba(255,255,255,0.03)",
                    }}
                  >
                    <BrandLogo
                      logo={d.brand}
                      height={10}
                      mono={false}
                      className="invert brightness-0 opacity-90 contrast-105"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-[11.5px] truncate"
                      style={{ color: theme.bodyText }}
                    >
                      {d.title}
                    </div>
                    <div
                      className="text-[10px] truncate"
                      style={{ color: theme.mutedText }}
                    >
                      {d.result}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div
              className="text-[11px] uppercase tracking-[0.15em] font-medium"
              style={{ color: theme.textSoft }}
            >
              Best for
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {data.bestFor.map((t) => (
                <span
                  key={t}
                  className="rounded-full border px-2.5 py-1 text-[11px]"
                  style={{
                    borderColor: "rgba(255,255,255,0.14)",
                    background: "rgba(255,255,255,0.04)",
                    color: theme.bodyText,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 mb-2">
            <div
              className="text-[11px] uppercase tracking-[0.15em] font-medium"
              style={{ color: theme.mutedText }}
            >
              Not ideal for
            </div>
            <div
              className="mt-1.5 text-[12px]"
              style={{ color: theme.bodyText, opacity: 0.85 }}
            >
              {data.notIdeal}
            </div>
          </div>
        </div>

        <div className="relative px-5 pb-5 pt-3 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <div
                className="text-[10px] uppercase tracking-[0.15em] font-medium"
                style={{ color: theme.mutedText }}
              >
                Rate
              </div>
              <div
                className="mt-1 text-[15px] font-medium"
                style={{
                  background: `linear-gradient(135deg, #ffffff 0%, ${theme.text} 55%, ${theme.textSoft} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {data.rateLow} – {data.rateHigh}
              </div>
            </div>
            <div className="text-right">
              <div
                className="text-[10px] uppercase tracking-[0.15em] font-medium"
                style={{ color: theme.mutedText }}
              >
                Response
              </div>
              <div
                className="mt-1 text-[13px]"
                style={{ color: theme.bodyText }}
              >
                {data.response}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <MotionLink
              to="/sponsor/campaigns/new"
              onClick={(e) => e.stopPropagation()}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-brand px-3 py-2 text-[11.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow"
            >
              Start brief
              <ArrowUpRight className="h-3 w-3" />
            </MotionLink>
            <motion.button
              type="button"
              onClick={onShortlist}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-[11.5px] font-medium transition-colors"
              style={{
                borderColor: shortlisted ? `${theme.accent}66` : "rgba(255,255,255,0.15)",
                color: shortlisted ? theme.accent : theme.bodyText,
                background: shortlisted ? `${theme.accent}14` : "rgba(255,255,255,0.03)",
              }}
            >
              {shortlisted ? (
                <>
                  <Check className="h-3 w-3" strokeWidth={3} />
                  Added
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-3 w-3" />
                  Shortlist
                </>
              )}
            </motion.button>
          </div>
        </div>
        </>
        )}
      </div>
    </div>
  );
}

function RosterBack({
  theme,
  data,
  rosterInfo,
  onShortlist,
  shortlisted,
  stopWheel,
}: {
  theme: UniTheme;
  data: AthleteData;
  rosterInfo: RosterSummary;
  onShortlist: (e: MouseEvent<HTMLButtonElement>) => void;
  shortlisted: boolean;
  stopWheel: (e: WheelEvent<HTMLDivElement>) => void;
}) {
  const health = rosterInfo.healthScore;
  const healthTone =
    health == null
      ? "bg-white/10"
      : health >= 85
        ? "bg-emerald-400"
        : health >= 70
          ? "bg-gradient-brand"
          : "bg-amber-400";
  return (
    <>
      <div className="relative flex items-center justify-between px-5 pt-5">
        <div
          className="text-[10px] uppercase tracking-[0.2em] font-medium"
          style={{ color: theme.mutedText }}
        >
          On roster
        </div>
        <div
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px]"
          style={{
            borderWidth: 1,
            borderColor: `${theme.accent}55`,
            backgroundColor: `${theme.accent}15`,
            color: theme.accent,
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: theme.pulse }}
          />
          #{data.number} · {data.positionShort}
        </div>
      </div>

      <div
        data-card-scroll
        onWheel={stopWheel}
        style={{ overscrollBehavior: "contain" }}
        className="relative flex-1 min-h-0 overflow-y-auto custom-scroll px-5 py-4"
      >
        {health != null && (
          <div>
            <div
              className="text-[11px] uppercase tracking-[0.15em] font-medium flex items-center justify-between"
              style={{ color: theme.accent }}
            >
              <span>Deal health</span>
              <span
                className="font-mono text-[11px]"
                style={{ color: theme.text }}
              >
                {health}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full ${healthTone}`}
                style={{ width: `${health}%` }}
              />
            </div>
          </div>
        )}

        <div className="mt-5 grid grid-cols-3 gap-1.5">
          <MiniStat
            theme={theme}
            label="Active"
            value={
              rosterInfo.activeDeals != null ? String(rosterInfo.activeDeals) : "—"
            }
          />
          <MiniStat
            theme={theme}
            label="Typical"
            value={rosterInfo.rateTypical ?? data.rateLow}
          />
          <MiniStat
            theme={theme}
            label="Past"
            value={
              rosterInfo.pastDealsCount != null
                ? String(rosterInfo.pastDealsCount)
                : String(data.pastDeals.length)
            }
          />
        </div>

        {rosterInfo.lastSponsor && (
          <div className="mt-5">
            <div
              className="text-[11px] uppercase tracking-[0.15em] font-medium"
              style={{ color: theme.textSoft }}
            >
              Represented by
            </div>
            <div
              className="mt-2 inline-flex items-center gap-2 rounded-full border px-3 py-1.5"
              style={{
                borderColor: "rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.04)",
              }}
            >
              <BrandLogo
                logo={rosterInfo.lastSponsor}
                height={12}
                mono={!!rosterInfo.lastSponsor.needsInvert}
              />
              <span className="text-[11.5px]" style={{ color: theme.bodyText }}>
                {rosterInfo.lastSponsor.shortName}
              </span>
            </div>
          </div>
        )}

        {rosterInfo.complianceNote && (
          <div className="mt-5">
            <div
              className="text-[11px] uppercase tracking-[0.15em] font-medium"
              style={{ color: theme.textSoft }}
            >
              Compliance
            </div>
            <div
              className="mt-1.5 text-[12px] leading-snug"
              style={{ color: theme.bodyText }}
            >
              {rosterInfo.complianceNote}
            </div>
          </div>
        )}

        {rosterInfo.note && (
          <div
            className="mt-4 mb-2 text-[12px]"
            style={{ color: theme.bodyText, opacity: 0.85 }}
          >
            {rosterInfo.note}
          </div>
        )}
      </div>

      <div className="relative px-5 pb-5 pt-3 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <div
              className="text-[10px] uppercase tracking-[0.15em] font-medium"
              style={{ color: theme.mutedText }}
            >
              Response
            </div>
            <div className="mt-1 text-[13px]" style={{ color: theme.bodyText }}>
              {data.response}
            </div>
          </div>
          <div className="text-right">
            <div
              className="text-[10px] uppercase tracking-[0.15em] font-medium"
              style={{ color: theme.mutedText }}
            >
              Location
            </div>
            <div className="mt-1 text-[13px]" style={{ color: theme.bodyText }}>
              {data.location}
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <motion.button
            type="button"
            onClick={(e) => { e.stopPropagation(); rosterInfo.onPrimaryAction?.(); }}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-brand px-3 py-2 text-[11.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow"
          >
            {rosterInfo.primaryLabel ?? "Open record"}
            <ArrowUpRight className="h-3 w-3" />
          </motion.button>
          {!rosterInfo.hideShortlist && (
            <motion.button
              type="button"
              onClick={onShortlist}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-[11.5px] font-medium transition-colors"
              style={{
                borderColor: shortlisted ? `${theme.accent}66` : "rgba(255,255,255,0.15)",
                color: shortlisted ? theme.accent : theme.bodyText,
                background: shortlisted ? `${theme.accent}14` : "rgba(255,255,255,0.03)",
              }}
            >
              {shortlisted ? (
                <>
                  <Check className="h-3 w-3" strokeWidth={3} />
                  Saved
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-3 w-3" />
                  Save
                </>
              )}
            </motion.button>
          )}
        </div>
        {rosterInfo.secondaryAction && (
          <motion.button
            type="button"
            onClick={(e) => { e.stopPropagation(); rosterInfo.secondaryAction!.onClick(); }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
            className="mt-2 w-full inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-[11.5px] font-medium transition-colors"
            style={{
              borderColor: `${theme.accent}40`,
              color: theme.accent,
              background: `${theme.accent}0d`,
            }}
          >
            {rosterInfo.secondaryAction.label}
          </motion.button>
        )}
      </div>
    </>
  );
}

function MiniStat({
  theme,
  label,
  value,
}: {
  theme: UniTheme;
  label: string;
  value: string;
}) {
  return (
    <div
      className="rounded-lg border px-2.5 py-2"
      style={{
        borderColor: "rgba(255,255,255,0.1)",
        background: "rgba(255,255,255,0.03)",
      }}
    >
      <div
        className="text-[9.5px] uppercase tracking-[0.12em]"
        style={{ color: theme.mutedText }}
      >
        {label}
      </div>
      <div
        className="mt-0.5 text-[13px] font-semibold"
        style={{ color: theme.text }}
      >
        {value}
      </div>
    </div>
  );
}
