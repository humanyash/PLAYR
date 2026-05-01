import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { AthleteClip as Clip } from "@/lib/clips";
import BrandLogo from "@/components/ui/BrandLogo";

type Variant = "thumb" | "hero" | "approval";

const ASPECT: Record<Variant, string> = {
  thumb: "aspect-[4/5]",
  hero: "aspect-[9/16]",
  approval: "aspect-[4/3]",
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

export default function AthleteClip({
  clip,
  variant = "thumb",
  className = "",
  showChrome,
}: {
  clip: Clip;
  variant?: Variant;
  className?: string;
  showChrome?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [canPlay, setCanPlay] = useState(true);
  const reducedMotion = prefersReducedMotion();

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(!!entry?.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reducedMotion || !canPlay) return;
    if (inView) {
      v.play().catch(() => setCanPlay(false));
    } else {
      v.pause();
    }
  }, [inView, canPlay, reducedMotion]);

  const shouldShowChrome = showChrome ?? variant === "thumb";

  return (
    <div
      ref={rootRef}
      className={`relative overflow-hidden rounded-lg border border-white/5 bg-ink-900 ${ASPECT[variant]} ${className}`}
    >
      {clip.poster && (
        <img
          src={clip.poster}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      )}
      {!reducedMotion && canPlay && (
        <video
          ref={videoRef}
          src={clip.src}
          poster={clip.poster}
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setCanPlay(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/10 pointer-events-none" />

      {(variant === "hero" || !canPlay) && (
        <div className="absolute inset-0 grid place-items-center pointer-events-none">
          <div className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 grid place-items-center">
            <Play className="h-4 w-4 text-white fill-white" />
          </div>
        </div>
      )}

      {variant === "approval" && (
        <div className="absolute bottom-1.5 left-1.5 right-1.5 pointer-events-none">
          <div className="h-1 w-full rounded-full bg-white/15 overflow-hidden">
            <div className="h-full w-2/5 bg-white/70" />
          </div>
        </div>
      )}

      {shouldShowChrome && variant === "thumb" && (
        <>
          <div className="absolute top-1.5 left-1.5 pointer-events-none">
            {clip.brand && (
              <div className="rounded-md bg-black/50 backdrop-blur-md border border-white/10 px-1.5 py-1">
                <BrandLogo logo={clip.brand} height={10} mono={!!clip.brand.needsInvert} />
              </div>
            )}
          </div>
          <div className="absolute bottom-1.5 left-1.5 right-1.5 flex items-center justify-between text-[9.5px] font-mono text-white/85 pointer-events-none">
            <span>{clip.duration}</span>
            <span>{clip.views}</span>
          </div>
        </>
      )}
    </div>
  );
}
