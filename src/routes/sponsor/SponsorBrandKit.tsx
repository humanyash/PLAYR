import { Download, Plus, Upload } from "lucide-react";
import PageHeader from "@/components/shell/PageHeader";
import EmptyState from "@/components/shell/EmptyState";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { useDemo } from "@/components/shell/DemoContext";

export default function SponsorBrandKit() {
  const { demo } = useDemo();
  return (
    <div className="max-w-[1000px] mx-auto">
      <PageHeader
        eyebrow={<>Brand kit</>}
        title={
          <>
            Everything athletes need to <span className="font-serif italic gradient-text">stay on brand</span>
          </>
        }
        description="Drop logos, fonts, colors, splash templates, and required disclosure once — every campaign inherits them."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white shadow-glow-sm">
            <Upload className="h-3.5 w-3.5" /> Upload asset
          </button>
        }
      />

      {!demo && (
        <div className="mt-8 rounded-2xl border border-white/5 bg-ink-800/40 p-8">
          <EmptyState
            icon={<Upload className="h-5 w-5" />}
            title="No brand assets yet"
            description="Upload logos, colours, and splash templates — athletes use these automatically when creating content."
          />
          <div className="mt-5 flex justify-center">
            <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow">
              <Upload className="h-3.5 w-3.5" /> Upload first asset
            </button>
          </div>
        </div>
      )}

      {demo && (
      <div className="mt-8 grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Logos</div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[LOGOS.nike, LOGOS.nike, LOGOS.nike].map((l, i) => (
              <div key={i} className="aspect-square rounded-lg border border-white/10 bg-white/[0.02] grid place-items-center">
                <BrandLogo logo={l} height={28} mono />
              </div>
            ))}
            <button className="aspect-square rounded-lg border border-dashed border-white/15 bg-white/[0.02] grid place-items-center text-text-muted hover:text-text-primary hover:border-white/30 transition-colors">
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Brand colors</div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {[
              { n: "Swoosh black", c: "#0a0a0a" },
              { n: "Heritage red", c: "#e21e28" },
              { n: "Volt", c: "#e0ff00" },
              { n: "Cream", c: "#f3eadc" },
              { n: "Cloud", c: "#f5f5f5" },
            ].map((c) => (
              <div key={c.n} className="rounded-lg border border-white/10 overflow-hidden">
                <div className="h-12" style={{ backgroundColor: c.c }} />
                <div className="px-2 py-1.5">
                  <div className="text-[10px] text-text-primary truncate">{c.n}</div>
                  <div className="text-[9px] text-text-muted font-mono">{c.c}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Splash & outro</div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { l: "Heritage black", g: "linear-gradient(135deg, #0a0a0a 0%, #222 100%)" },
              { l: "Volt burst", g: "linear-gradient(135deg, #e0ff00 0%, #0a0a0a 100%)" },
            ].map((t) => (
              <div
                key={t.l}
                className="relative aspect-video rounded-lg overflow-hidden border border-white/10"
                style={{ background: t.g }}
              >
                <div className="absolute inset-0 grid place-items-center">
                  <BrandLogo logo={LOGOS.nike} height={20} mono={t.l.includes("Heritage")} />
                </div>
                <div className="absolute bottom-1 left-1 text-[9px] text-white/80">{t.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/5 bg-ink-800/40 p-5">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Required disclosure</div>
          <div className="mt-3 rounded-xl border border-coral-500/30 bg-gradient-brand-soft p-3.5 text-[12px] text-text-primary">
            "Paid partnership with <span className="font-semibold">Nike</span>. #ad"
          </div>
          <div className="mt-3 text-[11px] text-text-muted">
            Auto-baked into every subtitle track at export. Non-negotiable across all campaigns.
          </div>
          <button className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[11.5px] text-text-secondary hover:text-text-primary">
            <Download className="h-3 w-3" /> Download full brand PDF
          </button>
        </div>
      </div>
      )}
    </div>
  );
}
