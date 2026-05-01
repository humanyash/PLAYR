import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Circle,
  Scissors,
  Film,
  Merge,
  Type,
  Sparkles,
  PlayCircle,
  Music,
  Sticker,
  Download,
  Play,
  Pause,
  VolumeX,
  Volume2,
  ChevronDown,
  Share2,
  Bold,
  Italic,
  Underline,
  Check,
  Plus,
} from "lucide-react";
import { LOGOS } from "@/lib/logos";
import BrandLogo from "../ui/BrandLogo";

type ToolKey =
  | "record"
  | "trim"
  | "cut"
  | "merge"
  | "subtitles"
  | "splash"
  | "outro"
  | "music"
  | "stickers"
  | "export";

interface Tool {
  key: ToolKey;
  label: string;
  Icon: typeof Circle;
}

const TOOLS: Tool[] = [
  { key: "record", label: "Record", Icon: Circle },
  { key: "trim", label: "Trim", Icon: Film },
  { key: "cut", label: "Cut", Icon: Scissors },
  { key: "merge", label: "Merge", Icon: Merge },
  { key: "subtitles", label: "Subtitles", Icon: Type },
  { key: "splash", label: "Splash", Icon: Sparkles },
  { key: "outro", label: "Outro", Icon: PlayCircle },
  { key: "music", label: "Music", Icon: Music },
  { key: "stickers", label: "Stickers", Icon: Sticker },
  { key: "export", label: "Export", Icon: Download },
];

interface Subtitle {
  id: string;
  start: string;
  end: string;
  text: string;
}

const SUBTITLES: Subtitle[] = [
  { id: "s1", start: "00:00", end: "00:04", text: "First pair I ever got." },
  { id: "s2", start: "00:04", end: "00:09", text: "Changed how I trained, no joke." },
  { id: "s3", start: "00:09", end: "00:13", text: "The grip, the drop — it just clicked." },
  { id: "s4", start: "00:13", end: "00:18", text: "Swipe up to shop." },
];

interface PlayerStudioEditorProps {
  projectName?: string;
  duration?: string;
}

export default function PlayerStudioEditor({
  projectName = "Nike × Colorado — First Pair.mp4",
  duration = "0:42",
}: PlayerStudioEditorProps) {
  const [active, setActive] = useState<ToolKey>("subtitles");

  return (
    <div className="relative w-full">
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[48px] bg-gradient-brand-soft blur-3xl opacity-35 pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[20px] p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-white/15 shadow-card overflow-hidden force-dark-ui"
        style={{ colorScheme: "dark" }}
      >
        <div className="relative rounded-[19px] bg-ink-900/92 backdrop-blur-xl overflow-hidden">
          <TopBar projectName={projectName} duration={duration} />

          <div className="flex">
            <ToolRail active={active} onChange={setActive} />

            <div className="flex-1 flex flex-col min-w-0">
              <div className="flex min-h-[360px]">
                <PreviewCanvas duration={duration} />
                <RightPanel active={active} />
              </div>

              <TimelineStrip />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function TopBar({ projectName, duration }: { projectName: string; duration: string }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-white/5 bg-ink-900/60">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>

        <div className="mx-2 h-5 w-px bg-white/8" />

        <div className="flex items-center gap-1.5 min-w-0">
          <span className="h-1.5 w-1.5 rounded-full bg-coral-500 animate-pulse" />
          <span className="text-[12.5px] text-text-primary truncate">{projectName}</span>
          <span className="text-[10px] text-text-muted">· unsaved</span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="hidden md:flex items-center gap-1.5 text-[11px] text-text-muted">
          <span className="font-mono tabular-nums">0:23</span>
          <span className="text-text-faint">/</span>
          <span className="font-mono tabular-nums">{duration}</span>
        </div>
        <button className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11.5px] text-text-secondary hover:bg-white/10 transition-colors">
          <Share2 className="h-3 w-3" />
          Share
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-1.5 text-[11.5px] font-medium text-white shadow-glow-sm">
          <Download className="h-3 w-3" />
          Export
        </button>
      </div>
    </div>
  );
}

function ToolRail({ active, onChange }: { active: ToolKey; onChange: (t: ToolKey) => void }) {
  return (
    <div className="w-14 shrink-0 border-r border-white/5 bg-ink-900/50 py-3 flex flex-col items-stretch gap-1">
      {TOOLS.map((tool) => {
        const isActive = active === tool.key;
        const Icon = tool.Icon;
        return (
          <button
            key={tool.key}
            type="button"
            onClick={() => onChange(tool.key)}
            aria-label={tool.label}
            className={`group relative mx-1.5 flex flex-col items-center gap-0.5 rounded-lg py-2 transition-colors ${
              isActive
                ? "bg-gradient-brand-soft text-text-primary"
                : "text-text-muted hover:text-text-primary hover:bg-white/5"
            }`}
          >
            {isActive && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-r-full bg-gradient-to-b from-coral-500 to-orange-500" />
            )}
            <Icon className="h-4 w-4" strokeWidth={tool.key === "record" ? 0 : 1.75} fill={tool.key === "record" ? "currentColor" : "none"} />
            <span className="text-[9px] tracking-tight">{tool.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function PreviewCanvas({ duration }: { duration: string }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  return (
    <div className="flex-1 min-w-0 relative p-5 flex flex-col items-center justify-center bg-gradient-to-b from-ink-950 to-ink-900 border-r border-white/5">
      <div className="relative w-full max-w-[230px] aspect-[9/16] rounded-[20px] overflow-hidden bg-black shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(145deg, var(--bg-surface-elevated) 0%, var(--bg-surface) 45%, var(--bg-base) 100%), radial-gradient(circle at 50% 60%, rgba(220,38,38,0.22), transparent 60%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0 1px, transparent 1px 3px)",
          }}
        />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md px-2 py-1 text-[9px] font-mono text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-coral-500 animate-pulse" />
            00:23 / {duration}
          </div>
          <BrandLogo logo={LOGOS.nike} height={10} mono />
        </div>

        <div className="absolute inset-0 grid place-items-center">
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="grid h-12 w-12 place-items-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? (
              <Pause className="h-5 w-5 text-white" fill="currentColor" />
            ) : (
              <Play className="h-5 w-5 text-white translate-x-0.5" fill="currentColor" />
            )}
          </button>
        </div>

        <div className="absolute bottom-10 inset-x-3 text-center">
          <div
            className="mx-auto inline-block rounded px-2 py-1 text-[11px] font-semibold"
            style={{
              color: "white",
              background: "rgba(0,0,0,0.45)",
              boxShadow: "0 1px 0 rgba(0,0,0,0.4)",
              backdropFilter: "blur(2px)",
            }}
          >
            Swipe up to shop.
          </div>
        </div>

        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between">
          <div className="rounded-full bg-black/40 backdrop-blur-md px-2 py-0.5 text-[8.5px] text-white/80">
            SUBTITLE 3 OF 7
          </div>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="grid h-6 w-6 place-items-center rounded-full bg-black/40 backdrop-blur-md"
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? <VolumeX className="h-3 w-3 text-white" /> : <Volume2 className="h-3 w-3 text-white" />}
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[10px] text-text-muted">
        <span className="inline-flex items-center gap-1">
          <span className="h-1 w-1 rounded-full bg-emerald-400" />
          Draft autosaved
        </span>
        <span className="h-1 w-1 rounded-full bg-white/10" />
        <span>9:16 · H.264 · 30fps</span>
      </div>
    </div>
  );
}

function RightPanel({ active }: { active: ToolKey }) {
  return (
    <div className="w-[250px] shrink-0 border-l border-white/5 bg-ink-900/50">
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="p-4"
        >
          {active === "subtitles" && <SubtitlesPanel />}
          {active === "splash" && <SplashPanel />}
          {active === "outro" && <OutroPanel />}
          {active === "music" && <MusicPanel />}
          {active === "trim" && <TrimPanel />}
          {active === "cut" && <GenericPanel title="Cut" hint="Drag clip edges to cut. Alt-click to split." />}
          {active === "merge" && <GenericPanel title="Merge" hint="Select two adjacent clips to merge into one." />}
          {active === "record" && <GenericPanel title="Record" hint="Tap the red dot to start a new clip." />}
          {active === "stickers" && <GenericPanel title="Stickers" hint="Drag a sticker onto the preview." />}
          {active === "export" && <ExportPanel />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function PanelHeader({ title, count }: { title: string; count?: string }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted">{title}</div>
      {count && <div className="text-[10px] text-text-faint font-mono">{count}</div>}
    </div>
  );
}

function SubtitlesPanel() {
  const [activeId, setActiveId] = useState("s3");
  return (
    <div>
      <PanelHeader title="Subtitles" count={`${SUBTITLES.length} lines`} />

      <div className="space-y-1.5 max-h-[120px] overflow-hidden">
        {SUBTITLES.map((s) => {
          const isActive = s.id === activeId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className={`group w-full text-left rounded-lg border px-2.5 py-1.5 transition-colors ${
                isActive
                  ? "border-coral-500/30 bg-gradient-brand-soft"
                  : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className={`text-[9px] font-mono ${isActive ? "text-coral-400" : "text-text-faint"}`}>
                  {s.start}–{s.end}
                </span>
                {isActive && <span className="h-1 w-1 rounded-full bg-coral-500 animate-pulse" />}
              </div>
              <div className="mt-0.5 text-[11.5px] text-text-primary truncate">{s.text}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-3 border-t border-white/5 pt-3">
        <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Font</div>
        <button className="mt-1.5 flex items-center justify-between w-full rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-text-primary hover:border-white/20">
          <span>Inter Bold</span>
          <ChevronDown className="h-3 w-3 text-text-muted" />
        </button>

        <div className="mt-3 flex items-center gap-1">
          <button className="grid h-7 w-7 place-items-center rounded-md bg-gradient-brand-soft border border-coral-500/30 text-text-primary">
            <Bold className="h-3 w-3" />
          </button>
          <button className="grid h-7 w-7 place-items-center rounded-md border border-white/10 bg-white/[0.02] text-text-muted hover:text-text-primary">
            <Italic className="h-3 w-3" />
          </button>
          <button className="grid h-7 w-7 place-items-center rounded-md border border-white/10 bg-white/[0.02] text-text-muted hover:text-text-primary">
            <Underline className="h-3 w-3" />
          </button>
          <div className="ml-auto flex items-center gap-1">
            {["#ffffff", "#f43f5e", "#f97316", "#CFB87C", "#000000"].map((c) => (
              <button
                key={c}
                className={`h-4 w-4 rounded-full border ${
                  c === "#ffffff" ? "border-white/40" : "border-white/10"
                }`}
                style={{ backgroundColor: c }}
                aria-label={c}
              />
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1">
            <div className="flex items-center justify-between text-[10px] text-text-muted">
              <span>Size</span>
              <span className="font-mono text-text-secondary">16pt</span>
            </div>
            <div className="mt-1 relative h-1 rounded-full bg-white/10">
              <div className="absolute inset-y-0 left-0 w-[55%] rounded-full bg-gradient-brand" />
              <div className="absolute top-1/2 left-[55%] -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-white shadow-[0_0_0_3px_rgba(244,63,94,0.25)]" />
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-2">
          <div className="text-[10.5px] text-text-primary">
            Auto-disclosure <span className="text-text-muted">(#ad)</span>
          </div>
          <span className="relative inline-block h-4 w-7 rounded-full bg-gradient-brand">
            <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-white shadow" />
          </span>
        </div>
      </div>
    </div>
  );
}

function SplashPanel() {
  const templates = [
    { name: "Nike × Colorado", gradient: "linear-gradient(135deg, #000 0%, #CFB87C 100%)" },
    { name: "Clean brand", gradient: "linear-gradient(135deg, #0B0817 0%, #DC2626 100%)" },
    { name: "Fire pop", gradient: "linear-gradient(135deg, #DC2626 0%, #FBBF24 100%)" },
    { name: "Minimal", gradient: "linear-gradient(135deg, #151028 0%, #0F0B1E 100%)" },
  ];
  return (
    <div>
      <PanelHeader title="Splash screen" count="4 templates" />
      <div className="grid grid-cols-2 gap-2">
        {templates.map((t, i) => (
          <button
            key={t.name}
            className={`group relative aspect-video rounded-lg overflow-hidden border ${
              i === 0 ? "border-coral-500/40" : "border-white/10 hover:border-white/25"
            }`}
            style={{ background: t.gradient }}
          >
            <div className="absolute inset-0 grid place-items-center">
              <BrandLogo logo={LOGOS.nike} height={14} mono />
            </div>
            <div className="absolute bottom-0.5 left-1 text-[8.5px] text-white/80">{t.name}</div>
            {i === 0 && (
              <div className="absolute top-1 right-1 grid h-3.5 w-3.5 place-items-center rounded-full bg-coral-500">
                <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
              </div>
            )}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-2">
        <div className="text-[10.5px] text-text-primary">Duration</div>
        <div className="font-mono text-[10.5px] text-text-secondary">1.5s</div>
      </div>
      <button className="mt-3 w-full rounded-md border border-dashed border-white/15 bg-white/[0.02] py-2 text-[11px] text-text-secondary hover:text-text-primary inline-flex items-center justify-center gap-1.5">
        <Plus className="h-3 w-3" />
        Upload brand kit
      </button>
    </div>
  );
}

function OutroPanel() {
  return (
    <div>
      <PanelHeader title="Outro" />
      <div className="rounded-lg border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 aspect-video grid place-items-center">
        <div className="text-center">
          <div className="text-[14px] font-semibold gradient-text">Shop now</div>
          <div className="text-[9px] text-text-muted mt-0.5">nike.com/colorado</div>
        </div>
      </div>
      <div className="mt-2 space-y-1.5">
        {["CTA text", "Destination URL", "Logo placement"].map((f) => (
          <div
            key={f}
            className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1.5 text-[10.5px] text-text-primary"
          >
            <span className="text-text-secondary">{f}</span>
            <ChevronDown className="h-3 w-3 text-text-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}

function MusicPanel() {
  const tracks = [
    { name: "Open roads", artist: "Cleared · PLAYR", len: "0:42", active: true },
    { name: "Low fade", artist: "Cleared · PLAYR", len: "0:36" },
    { name: "City pulse", artist: "Cleared · PLAYR", len: "1:02" },
  ];
  return (
    <div>
      <PanelHeader title="Music" count="Royalty-free" />
      <div className="space-y-1.5">
        {tracks.map((t) => (
          <button
            key={t.name}
            className={`w-full text-left flex items-center gap-2 rounded-md px-2 py-1.5 ${
              t.active
                ? "bg-gradient-brand-soft border border-coral-500/30"
                : "bg-white/[0.02] border border-white/5 hover:bg-white/[0.04]"
            }`}
          >
            <div className="grid h-7 w-7 place-items-center rounded-md bg-gradient-brand">
              <Music className="h-3 w-3 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] text-text-primary truncate">{t.name}</div>
              <div className="text-[9.5px] text-text-muted">{t.artist}</div>
            </div>
            <div className="text-[9.5px] text-text-muted font-mono">{t.len}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function TrimPanel() {
  return (
    <div>
      <PanelHeader title="Trim" count="Clip 2 · 00:18" />
      <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
        <div className="relative h-10 rounded-md bg-gradient-to-r from-violet-700 via-coral-500 to-orange-500 overflow-hidden">
          <div className="absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.5)_0_1px,transparent_1px_6px)]" />
          <div className="absolute left-0 top-0 bottom-0 w-3 bg-black/50 border-r border-white/60 cursor-ew-resize" />
          <div className="absolute right-0 top-0 bottom-0 w-3 bg-black/50 border-l border-white/60 cursor-ew-resize" />
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-text-muted">
          <span>00:12</span>
          <span>00:30</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {["Fade in", "Fade out"].map((f) => (
          <div
            key={f}
            className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.02] px-2 py-1.5 text-[10.5px] text-text-secondary"
          >
            <span>{f}</span>
            <span className="relative inline-block h-3.5 w-6 rounded-full bg-white/10">
              <span className="absolute left-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-white/60" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExportPanel() {
  return (
    <div>
      <PanelHeader title="Export" />
      <div className="space-y-2">
        {[
          { label: "Format", value: "MP4 · H.264" },
          { label: "Resolution", value: "1080 × 1920" },
          { label: "Frame rate", value: "30 fps" },
          { label: "Compliance", value: "Disclosure ON" },
        ].map((r) => (
          <div
            key={r.label}
            className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1.5"
          >
            <span className="text-[10.5px] text-text-muted">{r.label}</span>
            <span className="text-[10.5px] text-text-primary">{r.value}</span>
          </div>
        ))}
      </div>
      <button className="mt-3 w-full rounded-md bg-gradient-brand py-2 text-[11.5px] font-medium text-white inline-flex items-center justify-center gap-1.5">
        <Download className="h-3 w-3" />
        Export 0:42 clip
      </button>
    </div>
  );
}

function GenericPanel({ title, hint }: { title: string; hint: string }) {
  return (
    <div>
      <PanelHeader title={title} />
      <div className="rounded-lg border border-dashed border-white/10 bg-white/[0.02] p-4 text-[11px] text-text-muted leading-relaxed">
        {hint}
      </div>
    </div>
  );
}

function TimelineStrip() {
  return (
    <div className="relative border-t border-white/5 bg-ink-950/60 px-4 py-3">
      <div className="flex items-center gap-2 text-[10px] text-text-muted mb-2">
        <span className="font-mono tabular-nums">00:00</span>
        <div className="flex-1 flex items-center gap-6">
          {["00:10", "00:20", "00:30", "00:40"].map((t) => (
            <span key={t} className="text-text-faint font-mono tabular-nums">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: "Intro", gradient: "linear-gradient(135deg, #991B1B 0%, #DC2626 100%)", width: "30%" },
            { label: "Product", gradient: "linear-gradient(135deg, #F43F5E 0%, #F97316 100%)", width: "45%" },
            { label: "CTA", gradient: "linear-gradient(135deg, #F97316 0%, #CFB87C 100%)", width: "25%" },
          ].map((c) => (
            <div
              key={c.label}
              className="relative h-10 rounded-md overflow-hidden border border-white/5"
              style={{ width: c.width }}
            >
              <div className="absolute inset-0 opacity-80" style={{ background: c.gradient }} />
              <div
                aria-hidden
                className="absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(90deg,rgba(0,0,0,0.25)_0_1px,transparent_1px_8px)]"
              />
              <div className="absolute bottom-0.5 left-1 text-[9px] font-medium text-white/90">
                {c.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-1.5 h-3 rounded bg-white/[0.03] relative overflow-hidden">
          <div className="absolute inset-y-0.5 left-[3%] w-[28%] rounded-sm bg-coral-500/50" />
          <div className="absolute inset-y-0.5 left-[35%] w-[22%] rounded-sm bg-coral-500/50" />
          <div className="absolute inset-y-0.5 left-[60%] w-[18%] rounded-sm bg-coral-500/50" />
          <div className="absolute inset-y-0.5 left-[80%] w-[15%] rounded-sm bg-coral-500/50" />
        </div>

        <div className="mt-1.5 h-6 rounded bg-white/[0.02] relative overflow-hidden">
          <div className="absolute inset-0 flex items-center">
            {Array.from({ length: 60 }).map((_, i) => {
              const h = 20 + Math.abs(Math.sin(i * 0.42 + 1.3)) * 80;
              return (
                <div
                  key={i}
                  className="flex-1 mx-px rounded-full bg-gradient-to-t from-violet-700 to-orange-500"
                  style={{ height: `${h}%` }}
                />
              );
            })}
          </div>
        </div>

        <div className="absolute top-0 bottom-0 w-px bg-coral-500" style={{ left: "55%" }}>
          <div className="absolute -top-1 -left-[5px] h-2.5 w-2.5 rotate-45 bg-coral-500" />
          <div className="absolute -bottom-1 -left-[5px] h-2.5 w-2.5 rotate-45 bg-coral-500" />
        </div>
      </div>
    </div>
  );
}
