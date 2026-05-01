import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  Scissors,
  Captions,
  Music4,
  Upload,
  Wand2,
  Share2,
  Type,
  Image as ImageIcon,
  UploadCloud,
  Video,
  Shield,
  Dot,
  SkipBack,
  SkipForward,
  Volume2,
  Camera,
  Mic,
  MousePointer2,
  SplitSquareVertical,
  Layers,
} from "lucide-react";
import { LOGOS } from "@/lib/logos";
import BrandLogo from "@/components/ui/BrandLogo";
import AthleteClip from "@/components/ui/AthleteClip";
import { firstClip } from "@/lib/clips";
import { useDemo } from "@/components/shell/DemoContext";

import type { LucideIcon } from "lucide-react";

interface ToolDef {
  id: string;
  label: string;
  Icon: LucideIcon;
}

const TOOLS: ToolDef[] = [
  { id: "cursor", label: "Cursor", Icon: MousePointer2 },
  { id: "split", label: "Split", Icon: SplitSquareVertical },
  { id: "blade", label: "Blade", Icon: Scissors },
  { id: "text", label: "Text", Icon: Type },
  { id: "export", label: "Export", Icon: Upload },
];

type TrackKey = "brand" | "video" | "audio" | "subs";

interface Block {
  start: number;
  end: number;
  label: string;
  tone?: "brand" | "neutral" | "accent";
}

const DEMO_DURATION = 30;
const DEMO_PLAYHEAD = 12;

const DEMO_TRACKS_BASE: Record<"splash" | "video" | "audio" | "subs" | "outro", Block[]> = {
  splash: [{ start: 0, end: 3, label: "Nike × Colorado", tone: "brand" }],
  video: [{ start: 0, end: 30, label: "Clip 01 — raw", tone: "neutral" }],
  audio: [{ start: 0, end: 30, label: "Voice-over + music", tone: "neutral" }],
  subs: [
    { start: 2, end: 7, label: "Morning in Boulder", tone: "accent" },
    { start: 7, end: 13, label: "First pair. First run.", tone: "accent" },
    { start: 13, end: 21, label: "Feels like I'm flying.", tone: "accent" },
    { start: 21, end: 27, label: "Sponsored by Nike × CU NIL.", tone: "accent" },
  ],
  outro: [{ start: 27, end: 30, label: "Credits + CTA", tone: "brand" }],
};

/** Four timeline rows: brand combines splash + outro */
const DEMO_TIMELINE_ROWS: Record<TrackKey, Block[]> = {
  brand: [...DEMO_TRACKS_BASE.splash, ...DEMO_TRACKS_BASE.outro],
  video: DEMO_TRACKS_BASE.video,
  audio: DEMO_TRACKS_BASE.audio,
  subs: DEMO_TRACKS_BASE.subs,
};

export default function PlayerStudioWorkspace() {
  const { demo } = useDemo();
  const [activeTool, setActiveTool] = useState<string>("blade");
  const [playing, setPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(demo ? DEMO_PLAYHEAD : 0);

  useEffect(() => {
    setPlayhead(demo ? DEMO_PLAYHEAD : 0);
  }, [demo]);

  useEffect(() => {
    if (!playing || !demo) return;
    const id = window.setInterval(() => {
      setPlayhead((v) => {
        const next = v + 0.15;
        if (next >= DEMO_DURATION) return 0;
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [playing, demo]);

  return (
    <div className="relative flex flex-col -mx-4 md:-mx-8 -my-4 md:-my-8 h-[calc(100vh-64px)] bg-[var(--bg-base)] text-text-primary border-t border-[var(--border-subtle)]">
      <TopBar playing={playing} playhead={playhead} setPlaying={setPlaying} demo={demo} />

      <div className="relative flex flex-1 min-h-0">
        <ToolRail active={activeTool} onSelect={setActiveTool} />

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="relative flex-1 min-h-0 flex bg-[var(--bg-surface-elevated)]/30">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-50 dark:opacity-60"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 25%, rgba(220,38,38,0.12) 0%, transparent 60%), radial-gradient(ellipse at 60% 90%, rgba(251,191,36,0.08) 0%, transparent 65%)",
              }}
            />
            <div className="relative flex-1 min-w-0 flex items-center justify-center p-4 md:p-6 overflow-hidden">
              <Preview demo={demo} playing={playing} playhead={playhead} />
            </div>
          </div>

          <Timeline demo={demo} playhead={playhead} setPlayhead={setPlayhead} />
        </div>
      </div>
    </div>
  );
}

function TopBar({
  playing,
  playhead,
  setPlaying,
  demo,
}: {
  playing: boolean;
  playhead: number;
  setPlaying: (v: boolean) => void;
  demo: boolean;
}) {
  return (
    <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[var(--border-default)] bg-[var(--bg-card)] backdrop-blur-xl px-4 md:px-6 py-2.5">
      <div className="flex items-center gap-3 min-w-0">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand">
          <Wand2 className="h-3.5 w-3.5 text-white" />
        </div>
        <div className="min-w-0">
          <div className="text-[13px] text-text-primary truncate">
            {demo ? "Nike × Colorado — First Pair.mp4" : "Untitled project"}
          </div>
          <div className="flex items-center gap-1.5 text-[10.5px] text-text-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${demo ? "bg-emerald-400" : "bg-white/25"}`} />
            {demo ? "Autosaved · 2s ago" : "Drop media to begin"}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <div className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-1 py-1">
          <button className="grid h-7 w-7 place-items-center rounded-full text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors">
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setPlaying(!playing)}
            className="grid h-7 w-7 place-items-center rounded-full bg-gradient-brand text-white shadow-glow-sm"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button className="grid h-7 w-7 place-items-center rounded-full text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors">
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="hidden md:block text-[11.5px] text-text-muted font-mono tabular-nums">
          {formatTime(playhead)} / {demo ? "0:30" : "0:00"}
        </div>

        <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-coral-500/30 bg-coral-500/10 px-2.5 py-1 text-[10.5px] text-coral-500">
          <Shield className="h-3 w-3" />
          Disclosure baked in
        </div>

        <button className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[12px] text-text-secondary hover:text-text-primary hover:border-white/20 transition-colors">
          <Share2 className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Share</span>
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-1.5 text-[12px] font-medium text-white shadow-glow-sm">
          <Upload className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Export</span>
        </button>
      </div>
    </div>
  );
}

function ToolRail({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <aside className="hidden md:flex flex-col items-stretch gap-1 border-r border-[var(--border-default)] bg-[var(--bg-card)] backdrop-blur-xl px-2 py-3 w-[68px] shrink-0">
      {TOOLS.map((t) => {
        const Icon = t.Icon;
        const isActive = active === t.id;
        return (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            className={`group relative flex flex-col items-center gap-1 rounded-xl py-2.5 text-[10px] uppercase tracking-wide transition-colors ${
              isActive
                ? "bg-gradient-brand-soft text-text-primary"
                : "text-text-muted hover:text-text-primary hover:bg-white/5"
            }`}
            title={t.label}
          >
            {isActive && (
              <span className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-gradient-brand" />
            )}
            <Icon className="h-4 w-4" />
            <span className="text-[9.5px]">{t.label}</span>
          </button>
        );
      })}
    </aside>
  );
}

function Preview({
  demo,
  playing,
  playhead,
}: {
  demo: boolean;
  playing: boolean;
  playhead: number;
}) {
  const duration = demo ? DEMO_DURATION : 0;

  return (
    <div className="relative flex flex-col items-center gap-4 h-full w-full">
      <div className="relative flex-1 min-h-0 flex items-center justify-center w-full">
        <div className="relative aspect-[9/16] h-full max-h-[640px] rounded-2xl overflow-hidden border border-[var(--border-strong)] shadow-card force-dark-ui bg-ink-900">
          {demo ? (
            <>
              <AthleteClip
                clip={firstClip()}
                variant="hero"
                className="!rounded-2xl !border-0 absolute inset-0"
                showChrome={false}
              />
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.18) 0%, transparent 32%, rgba(0,0,0,0.75) 100%)",
                }}
              />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 backdrop-blur-xl px-2 py-1 text-[10px] text-text-secondary">
                  <BrandLogo logo={LOGOS.colorado} height={10} mono={false} />
                  Colorado · Marcus Jenkins
                </div>
                <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/40 backdrop-blur-xl px-2 py-1 text-[10px] font-mono text-white">
                  <span className="h-1 w-1 rounded-full bg-coral-500 animate-pulse" />
                  REC
                </div>
              </div>

              <SubtitleOverlay playhead={playhead} />

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <BrandLogo logo={LOGOS.nike} height={14} mono />
                <div className="text-[10px] text-white/80 font-mono">
                  {formatTime(playhead)} / 0:30
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <button
                  className={`grid h-14 w-14 place-items-center rounded-full bg-white/10 backdrop-blur-xl border border-white/25 text-white transition-opacity ${
                    playing ? "opacity-0" : "opacity-100"
                  }`}
                  aria-label="Play"
                >
                  <Play className="h-6 w-6" />
                </button>
              </div>
            </>
          ) : (
            <EmptyPreview />
          )}
        </div>
      </div>

      <FrameStrip demo={demo} duration={duration} playhead={playhead} />
    </div>
  );
}

function EmptyPreview() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <div className="relative w-full h-full rounded-xl border-2 border-dashed border-white/15 bg-white/[0.02] grid place-items-center">
        <div className="text-center px-6 max-w-[220px]">
          <div className="grid h-14 w-14 mx-auto place-items-center rounded-2xl bg-gradient-brand shadow-glow-sm">
            <UploadCloud className="h-6 w-6 text-white" />
          </div>
          <div className="mt-4 text-[15px] font-medium text-text-primary">
            Drop a clip, paste a link, or press record.
          </div>
          <p className="mt-2 text-[12px] text-text-muted leading-relaxed">
            Anything you bring in lands on the Video track. Splash, audio, subtitles, and outro layers fill in automatically.
          </p>
          <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-text-muted">
            <Quick Icon={Camera} label="Record" />
            <Quick Icon={Upload} label="Upload" />
            <Quick Icon={Mic} label="Voice" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Quick({ Icon, label }: { Icon: typeof Camera; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1">
      <Icon className="h-3 w-3" />
      {label}
    </span>
  );
}

function SubtitleOverlay({ playhead }: { playhead: number }) {
  const current = DEMO_TRACKS_BASE.subs.find((b) => playhead >= b.start && playhead < b.end);
  if (!current) return null;
  return (
    <div className="absolute left-1/2 bottom-16 -translate-x-1/2 w-[85%]">
      <div className="rounded-md bg-black/55 backdrop-blur-sm px-3 py-1.5 text-center">
        <span className="text-[12.5px] font-medium text-white drop-shadow-sm leading-tight">
          {current.label}
        </span>
      </div>
    </div>
  );
}

function FrameStrip({
  demo,
  duration,
  playhead,
}: {
  demo: boolean;
  duration: number;
  playhead: number;
}) {
  if (!demo || duration === 0) return null;
  const count = 12;
  return (
    <div className="relative w-full max-w-[min(100%,640px)]">
      <div className="flex gap-1 rounded-xl border border-white/10 bg-white/[0.02] p-1.5 overflow-hidden">
        {Array.from({ length: count }).map((_, i) => {
          const t = (i / (count - 1)) * duration;
          const isCurrent = Math.abs(t - playhead) < duration / count / 2;
          const hue = 270 + (i / count) * 40;
          return (
            <div
              key={i}
              className={`flex-1 aspect-[9/16] min-h-[40px] rounded-md border ${
                isCurrent ? "border-coral-500/80" : "border-white/10"
              } overflow-hidden relative`}
              style={{
                background: `linear-gradient(${160 + i * 8}deg, hsl(${hue} 50% 18%), hsl(${hue + 20} 50% 10%))`,
              }}
            >
              {i === 0 && <span className="absolute inset-0 bg-gradient-brand opacity-30" />}
              {i === count - 1 && <span className="absolute inset-0 bg-gradient-brand opacity-25" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Timeline({
  demo,
  playhead,
  setPlayhead,
}: {
  demo: boolean;
  playhead: number;
  setPlayhead: (v: number) => void;
}) {
  const duration = demo ? DEMO_DURATION : 30;
  const rowRef = useRef<HTMLDivElement>(null);

  const onScrub = (e: React.MouseEvent) => {
    if (!demo || !rowRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setPlayhead(ratio * duration);
  };

  return (
    <div
      className="relative shrink-0 max-h-[140px] border-t border-[var(--border-default)] bg-[var(--bg-card)] backdrop-blur-xl flex flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2 px-3 py-1 border-b border-[var(--border-subtle)] min-h-0">
        <div className="flex items-center gap-1.5 text-[10.5px] text-text-muted">
          <Layers className="h-3 w-3" />
          Timeline
        </div>
        <Ruler duration={duration} />
        <div className="flex items-center gap-2 text-[10px] text-text-muted">
          <Volume2 className="h-3 w-3" />
          <span className="font-mono tabular-nums">-12 dB</span>
        </div>
      </div>

      <div
        className="relative px-3 py-1 flex-1 min-h-0 overflow-hidden"
        style={{ maxHeight: 108 }}
        onClick={onScrub}
        ref={rowRef}
      >
        {(["brand", "video", "audio", "subs"] as TrackKey[]).map((key) => (
          <TrackRow
            key={key}
            trackKey={key}
            blocks={demo ? DEMO_TIMELINE_ROWS[key] : []}
            duration={duration}
          />
        ))}
        <PlayheadLine percent={(playhead / duration) * 100} />
      </div>
    </div>
  );
}

function Ruler({ duration }: { duration: number }) {
  const ticks = Array.from({ length: Math.floor(duration / 5) + 1 }).map((_, i) => i * 5);
  return (
    <div className="hidden md:flex flex-1 items-center justify-between px-5 text-[10px] text-text-muted font-mono tabular-nums">
      {ticks.map((t) => (
        <span key={t}>{formatTime(t)}</span>
      ))}
    </div>
  );
}

function TrackRow({
  trackKey,
  blocks,
  duration,
}: {
  trackKey: TrackKey;
  blocks: Block[];
  duration: number;
}) {
  const meta = trackMeta(trackKey);
  const Icon = meta.icon;
  return (
    <div className="flex items-stretch gap-1.5 mt-1 first:mt-0 h-8">
      <div className="w-[88px] shrink-0 flex items-center gap-1.5 rounded-md border border-[var(--border-default)] bg-[var(--bg-raised)] px-2 h-8">
        <Icon className="h-3 w-3" style={{ color: meta.color }} />
        <div className="flex-1 min-w-0">
          <div className="text-[11px] text-text-primary truncate leading-tight">{meta.label}</div>
        </div>
      </div>

      <div className="relative flex-1 h-8 rounded-md border border-[var(--border-default)] bg-[var(--bg-raised)] overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 40px)",
          }}
        />
        {blocks.length === 0 && (
          <div className="absolute inset-2 rounded-md border border-dashed border-white/10 grid place-items-center">
            <span className="text-[10.5px] text-text-muted">Empty · drop {meta.labelLower} here</span>
          </div>
        )}

        {trackKey === "audio" && blocks.length > 0 && <WaveformMock />}

        {blocks.map((b, i) => {
          const left = (b.start / duration) * 100;
          const width = ((b.end - b.start) / duration) * 100;
          const tone =
            b.tone === "brand"
              ? "bg-gradient-brand text-white"
              : b.tone === "accent"
              ? "bg-coral-500/35 border border-coral-500/40 text-white"
              : "bg-white/10 border border-white/10 text-text-primary";
          return (
            <div
              key={i}
              className={`absolute top-1 bottom-1 rounded-md ${tone} px-2 flex items-center gap-1`}
              style={{ left: `${left}%`, width: `${width}%`, minWidth: "18px" }}
            >
              {trackKey === "subs" && <Dot className="h-3 w-3 opacity-70" />}
              {trackKey === "brand" && <ImageIcon className="h-3 w-3 opacity-80" />}
              {trackKey === "video" && <Video className="h-3 w-3 opacity-80" />}
              <span className="text-[10.5px] font-medium truncate">{b.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WaveformMock() {
  const count = 64;
  return (
    <div className="absolute inset-0 flex items-center gap-[1.5px] px-2">
      {Array.from({ length: count }).map((_, i) => {
        const h = 20 + Math.round(Math.sin(i * 0.7) * 18 + Math.random() * 12);
        return (
          <span
            key={i}
            className="w-[3px] bg-violet-400/35 rounded-full"
            style={{ height: `${Math.max(6, h)}%` }}
          />
        );
      })}
    </div>
  );
}

function PlayheadLine({ percent }: { percent: number }) {
  return (
    <div
      className="pointer-events-none absolute top-0 bottom-0 left-[100px] right-3"
      aria-hidden
    >
      <motion.div
        className="absolute top-0 bottom-0"
        animate={{ left: `${Math.max(0, Math.min(100, percent))}%` }}
        transition={{ type: "tween", duration: 0.08, ease: "linear" }}
        style={{ width: 2 }}
      >
        <div className="absolute inset-y-0 w-0.5 bg-gradient-to-b from-amber-400 via-orange-500 to-red-600 shadow-[0_0_12px_rgba(249,115,22,0.65)]" />
        <div className="absolute -top-1 -left-1 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-amber-300 to-red-600 shadow-[0_0_10px_rgba(251,191,36,0.75)]" />
      </motion.div>
    </div>
  );
}

function trackMeta(key: TrackKey) {
  switch (key) {
    case "brand":
      return {
        label: "Brand",
        labelLower: "brand",
        hint: "Splash & outro",
        color: "#F43F5E",
        icon: ImageIcon,
      };
    case "video":
      return {
        label: "Video",
        labelLower: "video",
        hint: "Main clip",
        color: "#A78BFA",
        icon: Video,
      };
    case "audio":
      return {
        label: "Audio",
        labelLower: "audio",
        hint: "VO + music",
        color: "#22D3EE",
        icon: Music4,
      };
    case "subs":
      return {
        label: "Subtitles",
        labelLower: "subtitles",
        hint: "Auto + edits",
        color: "#F97316",
        icon: Captions,
      };
  }
}

function formatTime(t: number) {
  const total = Math.max(0, Math.floor(t));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
