import { photoFor } from "@/lib/athletes";
import { LOGOS, type Logo } from "@/lib/logos";

export interface AthleteClip {
  id: string;
  src: string;
  poster?: string;
  duration: string;
  views: string;
  caption: string;
  athleteInitials: string;
  brand?: Logo;
}

// Portrait-oriented stock clips hotlinked from Pexels' public CDN.
// If the network blocks them at runtime, the poster image renders in place.
export const CLIPS: AthleteClip[] = [
  {
    id: "clip-mj-train",
    src: "https://videos.pexels.com/video-files/4761711/4761711-hd_720_1366_25fps.mp4",
    poster: photoFor("MJ"),
    duration: "0:23",
    views: "42K",
    caption: "Game day warm-up",
    athleteInitials: "MJ",
    brand: LOGOS.nike,
  },
  {
    id: "clip-kw-court",
    src: "https://videos.pexels.com/video-files/6253907/6253907-hd_720_1366_25fps.mp4",
    poster: photoFor("KW"),
    duration: "0:18",
    views: "31K",
    caption: "Dribble drill",
    athleteInitials: "KW",
    brand: LOGOS.adidas,
  },
  {
    id: "clip-jl-tunnel",
    src: "https://videos.pexels.com/video-files/3120159/3120159-hd_1080_1920_30fps.mp4",
    poster: photoFor("JL"),
    duration: "0:15",
    views: "27K",
    caption: "Tunnel walk",
    athleteInitials: "JL",
    brand: LOGOS.puma,
  },
  {
    id: "clip-ps-studio",
    src: "https://videos.pexels.com/video-files/5319839/5319839-hd_720_1366_25fps.mp4",
    poster: photoFor("PS"),
    duration: "0:27",
    views: "38K",
    caption: "Studio edit",
    athleteInitials: "PS",
    brand: LOGOS.nike,
  },
  {
    id: "clip-lv-locker",
    src: "https://videos.pexels.com/video-files/4761426/4761426-hd_720_1366_25fps.mp4",
    poster: photoFor("LV"),
    duration: "0:12",
    views: "19K",
    caption: "Locker room",
    athleteInitials: "LV",
    brand: LOGOS.asics,
  },
  {
    id: "clip-rb-field",
    src: "https://videos.pexels.com/video-files/5319754/5319754-hd_720_1366_25fps.mp4",
    poster: photoFor("RB"),
    duration: "0:21",
    views: "24K",
    caption: "Field sprint",
    athleteInitials: "RB",
    brand: LOGOS.nike,
  },
  {
    id: "clip-em-shot",
    src: "https://videos.pexels.com/video-files/6253905/6253905-hd_720_1366_25fps.mp4",
    poster: photoFor("EM"),
    duration: "0:24",
    views: "22K",
    caption: "Free throw routine",
    athleteInitials: "EM",
    brand: LOGOS.adidas,
  },
  {
    id: "clip-tn-drill",
    src: "https://videos.pexels.com/video-files/4761423/4761423-hd_720_1366_25fps.mp4",
    poster: photoFor("TN"),
    duration: "0:17",
    views: "16K",
    caption: "Footwork ladder",
    athleteInitials: "TN",
    brand: LOGOS.new_balance,
  },
];

const CLIP_BY_INITIALS: Record<string, AthleteClip[]> = (() => {
  const map: Record<string, AthleteClip[]> = {};
  CLIPS.forEach((c) => {
    const key = c.athleteInitials.toUpperCase();
    map[key] = map[key] ?? [];
    map[key].push(c);
  });
  return map;
})();

/** Returns up to `limit` clips, preferring ones tagged to `initials`. Cycles through the registry if needed. */
export function clipsFor(initials: string, limit = 6): AthleteClip[] {
  const key = (initials ?? "").toUpperCase();
  const own = CLIP_BY_INITIALS[key] ?? [];
  const rest = CLIPS.filter((c) => c.athleteInitials.toUpperCase() !== key);
  const out: AthleteClip[] = [];
  let i = 0;
  while (out.length < limit) {
    const src = [...own, ...rest][i % ([...own, ...rest].length || 1)];
    if (!src) break;
    out.push(src);
    i++;
  }
  return out;
}

export function firstClip(): AthleteClip {
  return CLIPS[0];
}
