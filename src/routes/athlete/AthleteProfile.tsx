import { Pencil, Star, Tag } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { photoFor, ATHLETES_BY_INITIALS } from "@/lib/athletes";

export default function AthleteProfile() {
  const me = ATHLETES_BY_INITIALS.MJ;
  const photo = photoFor("MJ");
  return (
    <div className="max-w-[1000px] mx-auto">
      <PageHeader
        eyebrow={<>Profile</>}
        title={<>Your <span className="font-serif italic gradient-text">public</span> card</>}
        description="This is what brands and your university see. Keep it current, keep it honest."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow">
            <Pencil className="h-3.5 w-3.5" /> Edit
          </button>
        }
      />

      <div className="mt-8 grid md:grid-cols-[280px_1fr] gap-5">
        <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5 flex flex-col items-center text-center">
          <div className="relative grid h-24 w-24 place-items-center rounded-full bg-gradient-brand shadow-glow-sm p-[2px]">
            <div className="h-full w-full rounded-full overflow-hidden bg-ink-900 grid place-items-center">
              {photo ? (
                <img
                  src={photo}
                  alt={me?.name ?? "Marcus Jenkins"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-[28px] font-bold gradient-text">MJ</span>
              )}
            </div>
          </div>
          <div className="mt-3 text-[18px] font-semibold text-text-primary">
            {me?.name ?? "Marcus Jenkins"}
          </div>
          <div className="text-[11.5px] text-text-muted">
            {me?.positionShort ?? "WR"} · {me?.position ?? "Football"} · {me?.year ?? "Jr"}
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5">
            <BrandLogo logo={LOGOS.colorado} height={16} mono={false} />
            <span className="text-[11.5px] text-text-secondary">Colorado Buffaloes</span>
          </div>
          <div className="mt-5 w-full grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg border border-white/5 bg-white/[0.02] p-2">
              <div className="text-text-muted">Score</div>
              <div className="text-text-primary font-semibold text-[14px] font-mono tabular-nums">
                {me?.overall ?? 90}
              </div>
            </div>
            <div className="rounded-lg border border-white/5 bg-white/[0.02] p-2">
              <div className="text-text-muted">Followers</div>
              <div className="text-text-primary font-semibold text-[14px] font-mono tabular-nums">
                {me?.audience[0]?.value ?? "42K"}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">About</div>
            <p className="mt-3 text-[13px] text-text-secondary leading-relaxed">
              Wide receiver with a soft spot for heritage footwear, hip-hop, and anything that moves fast.
              Comfortable on camera and love telling stories about the little moments nobody sees.
            </p>
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
            <div className="flex items-center justify-between">
              <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Interests</div>
              <button className="text-[11px] text-text-muted hover:text-text-primary inline-flex items-center gap-1">
                <Tag className="h-3 w-3" /> Add
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Heritage footwear", "Hip-hop", "Family", "Gaming", "Community", "Fashion"].map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-text-secondary">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Preferred brands</div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 rounded-full border border-coral-500/30 bg-coral-500/10 px-2.5 py-1 text-[11.5px] text-text-primary ring-1 ring-white/5">
                <BrandLogo logo={LOGOS.nike} height={12} mono /> <Star className="h-2.5 w-2.5 text-coral-400" />
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.06] dark:bg-white/[0.08] px-2.5 py-1 text-[11.5px] text-text-secondary inline-flex items-center gap-1.5 ring-1 ring-black/5 dark:ring-white/10">
                <BrandLogo logo={LOGOS.adidas} height={12} mono />
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.06] dark:bg-white/[0.08] px-2.5 py-1 text-[11.5px] text-text-secondary inline-flex items-center gap-1.5 ring-1 ring-black/5 dark:ring-white/10">
                <BrandLogo logo={LOGOS.puma} height={12} mono={false} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
