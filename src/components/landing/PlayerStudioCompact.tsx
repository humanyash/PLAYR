import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Circle,
  Download,
  Film,
  Sparkles,
  Type,
} from "lucide-react";
import { LOGOS } from "@/lib/logos";
import BrandLogo from "../ui/BrandLogo";
import AthleteClip from "../ui/AthleteClip";
import { firstClip } from "@/lib/clips";

type ToolKey = "record" | "trim" | "subtitles" | "splash" | "export";

const TOOLS: { key: ToolKey; label: string; Icon: typeof Circle }[] = [
  { key: "record", label: "Record", Icon: Circle },
  { key: "trim", label: "Trim", Icon: Film },
  { key: "subtitles", label: "Subtitles", Icon: Type },
  { key: "splash", label: "Splash", Icon: Sparkles },
  { key: "export", label: "Export", Icon: Download },
];

export default function PlayerStudioCompact() {
  const [active, setActive] = useState<ToolKey>("subtitles");

  return (
    <div className="relative w-full max-w-[480px]">
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[40px] bg-gradient-brand-soft blur-3xl opacity-35 pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[22px] p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-white/15 shadow-card overflow-hidden force-dark-ui"
        style={{ colorScheme: "dark" }}
      >
        {/* Force dark video-editor chrome in both themes. Video UIs stay dark. */}
        <div
          className="relative rounded-[21px] backdrop-blur-xl overflow-hidden"
          style={{ background: "rgba(11, 8, 23, 0.94)", color: "#f5f3ff" }}
        >
          <div
            className="flex items-center justify-between gap-3 px-3.5 py-2"
            style={{
              background: "rgba(11, 8, 23, 0.6)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
            }}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="h-1.5 w-1.5 rounded-full bg-coral-500 animate-pulse" />
              <span className="text-[11.5px] text-text-primary truncate">
                First Pair.mp4
              </span>
              <span className="text-[10px] text-text-muted shrink-0">· 0:42</span>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full bg-gradient-brand px-2.5 py-1 text-[11px] font-medium text-white shadow-glow-sm"
            >
              <Download className="h-3 w-3" />
              Export
            </button>
          </div>

          <div className="flex min-h-[260px]">
            <div
              className="w-11 shrink-0 py-2 flex flex-col items-stretch gap-0.5"
              style={{
                background: "rgba(11, 8, 23, 0.5)",
                borderRight: "1px solid rgba(255, 255, 255, 0.05)",
              }}
            >
              {TOOLS.map((tool) => {
                const isActive = active === tool.key;
                const Icon = tool.Icon;
                return (
                  <button
                    key={tool.key}
                    type="button"
                    onClick={() => setActive(tool.key)}
                    aria-label={tool.label}
                    title={tool.label}
                    className={`group relative mx-1.5 grid h-9 place-items-center rounded-lg transition-colors ${
                      isActive
                        ? "bg-gradient-brand-soft text-text-primary"
                        : "text-text-muted hover:text-text-primary hover:bg-white/5"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2px] rounded-r-full bg-gradient-to-b from-coral-500 to-orange-500" />
                    )}
                    <Icon
                      className="h-4 w-4"
                      strokeWidth={tool.key === "record" ? 0 : 1.75}
                      fill={tool.key === "record" ? "currentColor" : "none"}
                    />
                  </button>
                );
              })}
            </div>

            <div
              className="flex-1 min-w-0 relative flex items-center justify-center p-4"
              style={{ background: "linear-gradient(to bottom, #07060d, #0b0817)" }}
            >
              <div className="relative w-full max-w-[200px] aspect-[9/16] rounded-[16px] overflow-hidden bg-black shadow-[0_20px_40px_-16px_rgba(0,0,0,0.8)]">
                <AthleteClip clip={firstClip()} variant="hero" className="!rounded-[16px] !border-0 absolute inset-0 h-full w-full" />

                <div className="absolute top-2 left-2 right-2 flex items-center justify-between z-10">
                  <div className="inline-flex items-center gap-1 rounded-full bg-black/50 backdrop-blur-md px-1.5 py-0.5 text-[8.5px] font-mono text-white/90">
                    <span className="h-1 w-1 rounded-full bg-coral-500 animate-pulse" />
                    00:23
                  </div>
                  <div className="rounded-md bg-black/50 backdrop-blur-md px-1 py-0.5">
                    <BrandLogo logo={LOGOS.nike} height={8} mono />
                  </div>
                </div>

                <div className="absolute bottom-6 inset-x-3 text-center">
                  <div
                    className="mx-auto inline-block rounded px-1.5 py-0.5 text-[9.5px] font-semibold"
                    style={{
                      color: "white",
                      background: "rgba(0,0,0,0.45)",
                      backdropFilter: "blur(2px)",
                    }}
                  >
                    Swipe up to shop.
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-4 flex items-center justify-center">
        <Link
          to="/athlete/studio"
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[12px] text-text-secondary hover:text-text-primary hover:border-white/25 hover:bg-white/[0.06] transition-colors"
        >
          Open full studio
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
