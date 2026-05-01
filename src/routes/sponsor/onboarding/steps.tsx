import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Sparkles,
  Globe,
  Instagram,
  Loader2,
  Target,
  Trophy,
  Rocket,
  Megaphone,
  MapPin,
  Plus,
  ShieldCheck,
  Scale,
  FileWarning,
} from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import SearchInput from "@/components/ui/SearchInput";
import { LOGOS } from "@/lib/logos";
import type { OnboardingStep } from "@/components/shell/OnboardingFlow";
import AthleteCard3D, { type UniversityKey } from "@/components/landing/AthleteCard3D";

const ACCENT = "#F43F5E";

// ──────────────────────────────────────────────────────────────────────
// STEP 1 — AI brand-kit intake
// ──────────────────────────────────────────────────────────────────────

function BrandIntakeStep() {
  type Mode = "idle" | "scanning" | "ready";
  const [mode, setMode] = useState<Mode>("idle");
  const [inputType, setInputType] = useState<"url" | "insta">("url");
  const [value, setValue] = useState("");

  const startScan = () => {
    if (!value.trim() && mode === "idle") return;
    setMode("scanning");
    window.setTimeout(() => setMode("ready"), 1800);
  };

  const useExample = () => {
    setValue(inputType === "url" ? "nike.com" : "@nike");
    setMode("scanning");
    window.setTimeout(() => setMode("ready"), 1600);
  };

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_0.9fr] items-start">
      {/* Left — intake */}
      <div className="space-y-4">
        <div className="inline-flex gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
          <button
            type="button"
            onClick={() => setInputType("url")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] transition-colors ${
              inputType === "url"
                ? "bg-white/10 text-text-primary"
                : "text-text-muted hover:text-text-secondary"
            }`}
          >
            <Globe className="h-3 w-3" />
            Website URL
          </button>
          <button
            type="button"
            onClick={() => setInputType("insta")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] transition-colors ${
              inputType === "insta"
                ? "bg-white/10 text-text-primary"
                : "text-text-muted hover:text-text-secondary"
            }`}
          >
            <Instagram className="h-3 w-3" />
            Instagram handle
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
            Paste yours
          </div>
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 focus-within:border-brand-500/40 transition-colors">
            {inputType === "url" ? (
              <Globe className="h-4 w-4 text-text-muted shrink-0" />
            ) : (
              <Instagram className="h-4 w-4 text-text-muted shrink-0" />
            )}
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={inputType === "url" ? "yourbrand.com" : "@yourbrand"}
              className="flex-1 bg-transparent text-[13.5px] text-text-primary outline-none placeholder:text-text-muted"
              onKeyDown={(e) => e.key === "Enter" && startScan()}
            />
            <button
              type="button"
              onClick={startScan}
              disabled={!value.trim() || mode === "scanning"}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3 py-1.5 text-[11.5px] font-medium text-white shadow-glow-sm hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed transition-shadow"
            >
              {mode === "scanning" ? (
                <>
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Reading
                </>
              ) : (
                <>
                  <Sparkles className="h-3 w-3" />
                  Read my brand
                </>
              )}
            </button>
          </div>
          <div className="mt-3 flex items-center gap-3 text-[11px] text-text-muted">
            <span>Or try with sample data:</span>
            <button
              type="button"
              onClick={useExample}
              className="underline decoration-dotted underline-offset-[3px] text-text-secondary hover:text-text-primary transition-colors"
            >
              {inputType === "url" ? "nike.com" : "@nike"}
            </button>
          </div>
        </div>

        <div className="text-[11.5px] text-text-muted leading-relaxed">
          Our agent will extract your brand identity — colors, logo, tone of voice, typical
          audience — so you can skip the questionnaire. You'll review and override anything.
        </div>
      </div>

      {/* Right — reveal */}
      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 min-h-[320px] relative overflow-hidden">
        <AnimatePresence mode="wait">
          {mode === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full text-center gap-3 text-text-muted"
            >
              <div className="grid h-12 w-12 place-items-center rounded-full border border-dashed border-white/15 bg-white/[0.02]">
                <Sparkles className="h-5 w-5" style={{ color: ACCENT }} />
              </div>
              <div className="text-[13px]">Your brand kit appears here once we read your site.</div>
            </motion.div>
          )}
          {mode === "scanning" && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-5 flex flex-col gap-3"
            >
              {[
                "Fetching site…",
                "Detecting colors…",
                "Extracting logo…",
                "Reading tone of voice…",
                "Inferring audience…",
              ].map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.22 }}
                  className="flex items-center gap-2 text-[12.5px] text-text-secondary"
                >
                  <Loader2 className="h-3 w-3 animate-spin" style={{ color: ACCENT }} />
                  {line}
                </motion.div>
              ))}
            </motion.div>
          )}
          {mode === "ready" && (
            <motion.div
              key="ready"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-xl border border-white/10 bg-white/[0.05]">
                  <BrandLogo logo={LOGOS.nike} height={22} mono />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[14.5px] font-semibold text-text-primary">Nike, Inc.</div>
                  <div className="text-[11.5px] text-text-muted">Apparel · Athletic lifestyle</div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px]" style={{ background: `${ACCENT}20`, color: ACCENT }}>
                  <Check className="h-2.5 w-2.5" strokeWidth={3} /> Read
                </span>
              </div>

              <div>
                <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Brand colors</div>
                <div className="mt-2 flex gap-2">
                  {["#111111", "#FAFAFA", "#FA5400", "#FFFFFF"].map((c) => (
                    <div key={c} className="h-9 w-9 rounded-lg border border-white/10" style={{ background: c }} />
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Tone</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["Bold", "Athletic", "Empowering", "Iconic"].map((t) => (
                    <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-text-secondary">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Typical audience</div>
                <div className="mt-1.5 text-[12px] text-text-secondary leading-relaxed">
                  18-34 · athletes & fans · high engagement on lifestyle + performance content
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 2 — Objectives + budget slider
// ──────────────────────────────────────────────────────────────────────

const OBJECTIVES = [
  { id: "awareness", label: "Drive awareness", icon: Megaphone },
  { id: "sales", label: "Drive sales", icon: Trophy },
  { id: "launch", label: "Product launch", icon: Rocket },
  { id: "campus", label: "Campus activation", icon: MapPin },
] as const;

const BUDGET_PRESETS = [
  { label: "Pilot", amount: 5000 },
  { label: "Campaign", amount: 25000 },
  { label: "Season", amount: 100000 },
];

function ObjectivesStep() {
  const [selected, setSelected] = useState<string[]>(["awareness"]);
  const [budget, setBudget] = useState(25000);
  const [customDefs, setCustomDefs] = useState<{ id: string; label: string }[]>([]);
  const [showAddObjective, setShowAddObjective] = useState(false);
  const [draftObjective, setDraftObjective] = useState("");

  const toggleObj = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id].slice(-2)));

  const commitCustomObjective = () => {
    const label = draftObjective.trim();
    if (!label) return;
    const id = `custom:${crypto.randomUUID()}`;
    setCustomDefs((d) => [...d, { id, label }]);
    setDraftObjective("");
    setShowAddObjective(false);
    setSelected((s) => (s.includes(id) ? s : [...s, id].slice(-2)));
  };

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_0.9fr] items-start">
      {/* Left — objectives */}
      <div className="space-y-4">
        <div>
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
            Pick up to 2 objectives
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {OBJECTIVES.map((o) => {
              const isOn = selected.includes(o.id);
              const Icon = o.icon;
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => toggleObj(o.id)}
                  className={`group relative flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-all ${
                    isOn
                      ? "border-brand-500/50 bg-brand-500/[0.08]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <div
                    className={`grid h-8 w-8 place-items-center rounded-lg transition-colors ${
                      isOn ? "bg-gradient-brand text-white" : "bg-white/5 text-text-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="text-[12.5px] text-text-primary">{o.label}</div>
                  {isOn && (
                    <Check className="absolute top-2 right-2 h-3 w-3" style={{ color: ACCENT }} strokeWidth={3} />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-3">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted mb-2">
              Your objectives
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {customDefs.map((c) => {
                const isOn = selected.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleObj(c.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] transition-all max-w-full ${
                      isOn
                        ? "border-brand-500/50 bg-brand-500/[0.08] text-text-primary"
                        : "border-white/10 bg-white/[0.03] text-text-secondary hover:border-white/20 hover:text-text-primary"
                    }`}
                  >
                    <span className="truncate">{c.label}</span>
                    {isOn && <Check className="h-3 w-3 shrink-0" style={{ color: ACCENT }} strokeWidth={3} />}
                  </button>
                );
              })}

              {!showAddObjective ? (
                <button
                  type="button"
                  onClick={() => setShowAddObjective(true)}
                  className="inline-flex items-center gap-1 rounded-full border border-dashed border-white/20 bg-white/[0.02] px-3 py-1.5 text-[11.5px] text-text-secondary hover:border-brand-500/35 hover:text-text-primary transition-colors"
                  aria-label="Add custom objective"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[min(100%,240px)]">
                  <input
                    value={draftObjective}
                    onChange={(e) => setDraftObjective(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && commitCustomObjective()}
                    placeholder="e.g. Gen Z retention"
                    autoFocus
                    className="flex-1 min-w-[140px] rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[12.5px] text-text-primary outline-none focus:border-brand-500/40 placeholder:text-text-muted"
                  />
                  <button
                    type="button"
                    onClick={commitCustomObjective}
                    disabled={!draftObjective.trim()}
                    className="rounded-full border border-brand-500/40 bg-brand-500/[0.12] px-3 py-1.5 text-[11.5px] text-text-primary hover:bg-brand-500/[0.18] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddObjective(false);
                      setDraftObjective("");
                    }}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-[11.5px] text-text-secondary hover:text-text-primary transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Budget</div>
            <div className="text-[15px] font-semibold text-text-primary tabular-nums">
              ${budget.toLocaleString()}
            </div>
          </div>
          <input
            type="range"
            min={1000}
            max={500000}
            step={1000}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="mt-3 w-full accent-brand-500"
          />
          <div className="mt-3 flex gap-2">
            {BUDGET_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setBudget(p.amount)}
                className={`flex-1 rounded-full border px-3 py-1.5 text-[11.5px] transition-colors ${
                  budget === p.amount
                    ? "border-brand-500/50 bg-brand-500/[0.1] text-text-primary"
                    : "border-white/10 bg-white/[0.03] text-text-secondary hover:border-white/20 hover:text-text-primary"
                }`}
              >
                {p.label} · ${p.amount.toLocaleString()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right — context */}
      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-4">
        <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.15em] text-text-muted">
          <Target className="h-3.5 w-3.5" style={{ color: ACCENT }} />
          What you'll see next
        </div>
        <div className="text-[12.5px] text-text-secondary leading-relaxed">
          PLAYR ranks 800+ athletes across our partner universities against your objectives.
          Top matches get brief invitations, you review, you pay only when content lands.
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 space-y-2">
          <StatRow label="Est. matched athletes" value={String(Math.max(8, Math.round(budget / 3000)))} />
          <StatRow label="Deals this budget supports" value={String(Math.max(3, Math.round(budget / 8000)))} />
          <StatRow label="Typical reach" value={`${Math.round(budget * 5.8).toLocaleString()}`} />
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 3 — Targeting
// ──────────────────────────────────────────────────────────────────────

const UNIVERSITIES = [
  { id: "colorado", label: "Colorado", logo: LOGOS.colorado },
  { id: "asu", label: "Arizona State", logo: LOGOS.asu },
  { id: "harvard", label: "Harvard", logo: LOGOS.harvard },
  { id: "west_virginia", label: "West Virginia", logo: LOGOS.west_virginia },
  { id: "adams_state", label: "Adams State", logo: LOGOS.adams_state },
];

const SPORTS = ["Football", "Basketball", "Soccer", "Track", "Gymnastics", "Swimming"];
const CONTENT = ["UGC video", "Photo", "Lifestyle", "Performance", "Story", "Long-form"];

function TargetingStep() {
  const [uniQuery, setUniQuery] = useState("");
  const [unis, setUnis] = useState<string[]>(["colorado"]);
  const [sports, setSports] = useState<string[]>(["Football"]);
  const [content, setContent] = useState<string[]>(["UGC video", "Story"]);

  const toggle = (arr: string[], setArr: (a: string[]) => void, v: string) =>
    setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const q = uniQuery.trim().toLowerCase();
  const filteredUniversities = q
    ? UNIVERSITIES.filter((u) => u.label.toLowerCase().includes(q))
    : UNIVERSITIES;

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_0.9fr] items-start">
      <div className="space-y-5">
        <Section title="Universities">
          <SearchInput
            value={uniQuery}
            onChange={setUniQuery}
            placeholder="Search universities…"
            className="mb-2.5"
            aria-label="Search universities"
          />
          {filteredUniversities.length === 0 ? (
            <p className="text-[12px] text-text-muted py-1">No universities match “{uniQuery.trim()}”.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {filteredUniversities.map((u) => {
                const on = unis.includes(u.id);
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => toggle(unis, setUnis, u.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11.5px] transition-all ${
                      on
                        ? "border-brand-500/50 bg-brand-500/[0.08] text-text-primary"
                        : "border-white/10 bg-white/[0.03] text-text-secondary hover:border-white/20 hover:text-text-primary"
                    }`}
                  >
                    <BrandLogo logo={u.logo} height={12} mono={!on} />
                    {u.label}
                  </button>
                );
              })}
            </div>
          )}
        </Section>

        <Section title="Sports">
          <div className="flex flex-wrap gap-2">
            {SPORTS.map((s) => {
              const on = sports.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggle(sports, setSports, s)}
                  className={`rounded-full border px-3 py-1.5 text-[11.5px] transition-all ${
                    on
                      ? "border-brand-500/50 bg-brand-500/[0.08] text-text-primary"
                      : "border-white/10 bg-white/[0.03] text-text-secondary hover:border-white/20 hover:text-text-primary"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </Section>

        <Section title="Content type">
          <div className="flex flex-wrap gap-2">
            {CONTENT.map((c) => {
              const on = content.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggle(content, setContent, c)}
                  className={`rounded-full border px-3 py-1.5 text-[11.5px] transition-all ${
                    on
                      ? "border-brand-500/50 bg-brand-500/[0.08] text-text-primary"
                      : "border-white/10 bg-white/[0.03] text-text-secondary hover:border-white/20 hover:text-text-primary"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </Section>
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-4">
        <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.15em] text-text-muted">
          <Target className="h-3.5 w-3.5" style={{ color: ACCENT }} />
          Compliance defaults
        </div>
        <div className="space-y-2 text-[12px] text-text-secondary">
          {[
            "NCAA disclosure auto-attached",
            "Institution approval required",
            "Universities-only inventory",
            "Age 18+ verification enforced",
          ].map((t) => (
            <div key={t} className="flex items-start gap-2">
              <Check className="h-3 w-3 mt-1 shrink-0" style={{ color: ACCENT }} strokeWidth={3} />
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 4 — Sponsor compliance acknowledgment
// ──────────────────────────────────────────────────────────────────────

function SponsorComplianceStep() {
  const [ackFtc, setAckFtc] = useState(false);
  const [ackNil, setAckNil] = useState(false);
  const ready = ackFtc && ackNil;

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_0.9fr] items-start">
      <div className="space-y-4">
        <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
          Compliance & brand safety
        </div>
        <p className="text-[12.5px] text-text-secondary leading-relaxed">
          Sponsored athlete content is regulated. Confirm your marketing team understands how PLAYR
          documents disclosures, approvals, and payment timing before you brief athletes.
        </p>
        <ul className="space-y-2.5 text-[12px] text-text-secondary">
          <li className="flex gap-2">
            <Scale className="h-4 w-4 shrink-0 mt-0.5" style={{ color: ACCENT }} />
            <span>
              <span className="text-text-primary font-medium">FTC endorsement rules</span> — material
              connections must be clear and conspicuous; PLAYR generates disclosure language per deliverable.
            </span>
          </li>
          <li className="flex gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" style={{ color: ACCENT }} />
            <span>
              <span className="text-text-primary font-medium">State NIL + school policies</span> — campaigns
              route through institutional review where required; you see status before funds release.
            </span>
          </li>
          <li className="flex gap-2">
            <FileWarning className="h-4 w-4 shrink-0 mt-0.5" style={{ color: ACCENT }} />
            <span>
              <span className="text-text-primary font-medium">Prohibited categories</span> — alcohol, gaming,
              and other restricted verticals use policy packs; violations block checkout (demo).
            </span>
          </li>
        </ul>

        <div className="space-y-2 pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <input
              type="checkbox"
              checked={ackFtc}
              onChange={() => setAckFtc((v) => !v)}
              className="mt-1 rounded border-white/20"
            />
            <span className="text-[12px] text-text-secondary">
              Our brand team will follow FTC Guides on endorsements and native advertising for all PLAYR-backed
              posts.
            </span>
          </label>
          <label className="flex items-start gap-2.5 cursor-pointer rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <input
              type="checkbox"
              checked={ackNil}
              onChange={() => setAckNil((v) => !v)}
              className="mt-1 rounded border-white/20"
            />
            <span className="text-[12px] text-text-secondary">
              We will honor each university&apos;s NIL policy and only run activations that clear compliance
              workflows in PLAYR.
            </span>
          </label>
        </div>

        {!ready && (
          <p className="text-[11px] text-amber-400/90">
            Check both boxes to continue — this records acknowledgment for your audit trail (demo).
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-3">
        <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.15em] text-text-muted">
          <ShieldCheck className="h-3.5 w-3.5" style={{ color: ACCENT }} />
          Resources
        </div>
        <ul className="space-y-1.5 text-[12px] text-text-secondary">
          <li className="flex items-start gap-2">
            <Check className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: ACCENT }} strokeWidth={3} />
            <span>Model brief language with disclosure blocks</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: ACCENT }} strokeWidth={3} />
            <span>Deal archive + export for annual brand counsel review</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: ACCENT }} strokeWidth={3} />
            <span>Category blocklist synced from your legal team</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 5 — Reveal finale: your first matches
// ──────────────────────────────────────────────────────────────────────

const FIRST_MATCH_UNIS: UniversityKey[] = ["colorado", "asu", "harvard"];

function RevealFinaleStep() {
  const [revealed, setRevealed] = useState(0);
  useEffect(() => {
    const timers = FIRST_MATCH_UNIS.map((_, i) =>
      window.setTimeout(() => setRevealed(i + 1), 400 + i * 350),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  return (
    <div className="space-y-5">
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px]" style={{ background: `${ACCENT}14`, color: ACCENT, borderColor: `${ACCENT}55` }}>
          <Sparkles className="h-3 w-3" />
          3 high-fit athletes ready to brief
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-3 justify-items-center">
        {FIRST_MATCH_UNIS.map((uni, i) => (
          <motion.div
            key={uni}
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={i < revealed ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <AthleteCard3D university={uni} scale={0.82} hideToggle />
          </motion.div>
        ))}
      </div>
      <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-4 text-center text-[12.5px] text-text-secondary">
        Click "Finish" to open your dashboard — you'll be able to send briefs to these athletes immediately.
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">{title}</div>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-[11.5px]">
      <span className="text-text-muted">{label}</span>
      <span className="text-text-primary tabular-nums">{value}</span>
    </div>
  );
}

export const SPONSOR_ONBOARDING_STEPS: OnboardingStep[] = [
  {
    key: "brand-intake",
    label: "Connect brand",
    description: "Paste your site. We read the rest.",
    content: <BrandIntakeStep />,
  },
  {
    key: "objectives",
    label: "Objectives & budget",
    description: "Two decisions, done.",
    content: <ObjectivesStep />,
  },
  {
    key: "targeting",
    label: "Who to reach",
    description: "Universities, sports, content.",
    content: <TargetingStep />,
  },
  {
    key: "compliance",
    label: "Compliance",
    description: "FTC, NIL, and brand safety.",
    content: <SponsorComplianceStep />,
  },
  {
    key: "reveal",
    label: "First matches",
    description: "Three athletes, ready to brief.",
    content: <RevealFinaleStep />,
  },
];
