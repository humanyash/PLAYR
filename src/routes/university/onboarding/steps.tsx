import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Upload,
  Link2,
  Loader2,
  Brain,
  ShieldCheck,
  Sparkles,
  Users,
  AlertCircle,
  Scale,
  FileWarning,
  Send,
} from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import type { OnboardingStep } from "@/components/shell/OnboardingFlow";
import Switch from "@/components/ui/Switch";

const ACCENT = "#A78BFA";

function StepShell({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-5 md:grid-cols-[1fr_0.85fr] items-start">{children}</div>;
}

// ──────────────────────────────────────────────────────────────────────
// STEP 1 — SSO sign-in
// ──────────────────────────────────────────────────────────────────────

const SSO_PROVIDERS = [
  { id: "okta", name: "Okta", icon: "OK" },
  { id: "google", name: "Google Workspace", icon: "G" },
  { id: "microsoft", name: "Microsoft Entra", icon: "MS" },
];

function SsoStep() {
  const [signedIn, setSignedIn] = useState<string | null>(null);
  return (
    <StepShell>
      <div className="space-y-3">
        <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted">
          Use your university identity provider
        </div>
        <div className="space-y-2">
          {SSO_PROVIDERS.map((p) => {
            const on = signedIn === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSignedIn(on ? null : p.id)}
                className={`w-full flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                  on
                    ? "border-[#A78BFA]/50 bg-[#A78BFA]/[0.08]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                }`}
              >
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-white/[0.05] text-[11px] font-bold text-text-primary">
                  {p.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] text-text-primary">Continue with {p.name}</div>
                </div>
                {on ? (
                  <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px]" style={{ background: `${ACCENT}20`, color: ACCENT }}>
                    <Check className="h-2.5 w-2.5" strokeWidth={3} /> Connected
                  </span>
                ) : (
                  <span className="text-[11px] text-text-muted">Click to connect</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-3">
        <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.15em] text-text-muted">
          <ShieldCheck className="h-3.5 w-3.5" style={{ color: ACCENT }} />
          Enterprise-grade
        </div>
        <div className="text-[12.5px] text-text-secondary leading-relaxed">
          SSO means your compliance team inherits permissions automatically. No separate password
          to rotate. Role changes in your IdP propagate instantly to PLAYR.
        </div>
        <ul className="space-y-1.5 text-[12px] text-text-secondary">
          <LiCheck>SCIM auto-provisioning</LiCheck>
          <LiCheck>MFA enforced at provider</LiCheck>
          <LiCheck>FERPA-compliant data scope</LiCheck>
        </ul>
      </div>
    </StepShell>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 2 — Import roster (3 options)
// ──────────────────────────────────────────────────────────────────────

type ImportMode = "idle" | "sis" | "csv" | "url" | "done";

const SAMPLE_ATHLETES = [
  { name: "Marcus Jenkins", sport: "Football", position: "WR", year: "SO", invited: false },
  { name: "Aisha Patel", sport: "Soccer", position: "MF", year: "JR", invited: false },
  { name: "Darius Cole", sport: "Basketball", position: "PG", year: "SR", invited: false },
  { name: "Maya Thornton", sport: "Softball", position: "SS", year: "FR", invited: false },
  { name: "Jordan Reeves", sport: "Football", position: "QB", year: "JR", invited: false },
  { name: "Sofia Hernandez", sport: "Soccer", position: "FW", year: "SO", invited: false },
  { name: "Tyrell Washington", sport: "Basketball", position: "SF", year: "SR", invited: false },
  { name: "Emma Liu", sport: "Softball", position: "P", year: "JR", invited: false },
];

function RosterPreview() {
  const [athletes, setAthletes] = useState(SAMPLE_ATHLETES.map((a) => ({ ...a, selected: true })));
  const [invitedAll, setInvitedAll] = useState(false);

  const toggleSelect = (i: number) =>
    setAthletes((as) => as.map((a, idx) => (idx === i ? { ...a, selected: !a.selected } : a)));

  const selectedCount = athletes.filter((a) => a.selected).length;

  const sendInvites = () => {
    setInvitedAll(true);
    setAthletes((as) => as.map((a) => (a.selected ? { ...a, invited: true } : a)));
  };

  return (
    <div className="space-y-2.5">
      <div className="space-y-1">
        {athletes.map((a, i) => (
          <div
            key={a.name}
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 hover:bg-white/[0.03] transition-colors"
          >
            <button
              type="button"
              onClick={() => toggleSelect(i)}
              className={`grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors ${
                a.selected
                  ? "border-[#A78BFA]/60 bg-[#A78BFA]/20"
                  : "border-white/20 bg-white/[0.03]"
              }`}
            >
              {a.selected && <Check className="h-2.5 w-2.5 text-[#A78BFA]" strokeWidth={3} />}
            </button>
            <div className="flex-1 min-w-0">
              <div className="text-[12px] text-text-primary truncate">{a.name}</div>
              <div className="text-[10px] text-text-muted">{a.sport} · {a.position} · {a.year}</div>
            </div>
            {a.invited && (
              <span className="text-[9.5px] uppercase tracking-wider text-emerald-400 font-medium">Invited</span>
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-1">
        <span className="text-[10.5px] text-text-muted">{selectedCount} of {athletes.length} selected</span>
        <button
          type="button"
          onClick={sendInvites}
          disabled={invitedAll || selectedCount === 0}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3 py-1.5 text-[11px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Send className="h-3 w-3" />
          {invitedAll ? "Invites sent" : `Invite ${selectedCount} athletes`}
        </button>
      </div>
    </div>
  );
}

function ImportStep() {
  const [mode, setMode] = useState<ImportMode>("idle");
  const [progress, setProgress] = useState(0);
  const [sisLines, setSisLines] = useState<string[]>([]);
  const [urlValue, setUrlValue] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const COHORTS = [
    { sport: "Football", n: 105 },
    { sport: "Men's Basketball", n: 15 },
    { sport: "Women's Basketball", n: 14 },
    { sport: "Soccer", n: 28 },
    { sport: "Softball", n: 22 },
  ];
  const TOTAL = COHORTS.reduce((s, c) => s + c.n, 0);

  const runScan = (m: "sis" | "csv" | "url") => {
    setMode(m);
    setProgress(0);
    setSisLines([]);
    const lines = m === "sis"
      ? ["Connecting to sis.colorado.edu…", "Authenticating with FERPA scope…", "Pulling active rosters…", "Mapping positions & eligibility…", `Found ${TOTAL} athletes`]
      : m === "csv"
      ? ["Reading roster-fall-2026.csv…", "Validating headers…", `Parsed ${TOTAL} rows`, "Matching to existing records…"]
      : ["Scraping cubuffs.com/roster…", "Parsing athlete profiles…", "Deduplicating entries…", `Imported ${TOTAL} athletes`];
    lines.forEach((line, i) => {
      window.setTimeout(() => {
        setSisLines((ls) => [...ls, line]);
        setProgress(Math.round(((i + 1) / lines.length) * 100));
      }, 350 * (i + 1));
    });
    window.setTimeout(() => setMode("done"), 400 * lines.length + 400);
  };

  return (
    <StepShell>
      <div className="space-y-3">
        <AnimatePresence mode="wait">
          {mode === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2"
            >
              <OptionCard
                icon={Brain}
                title="AI scan our SIS + website"
                subtitle="Connects nightly — no manual work"
                recommended
                onClick={() => runScan("sis")}
              />
              <OptionCard
                icon={Upload}
                title="Upload a roster CSV"
                subtitle="Parse name, sport, year, NIL status"
                onClick={() => {
                  if (fileInputRef.current) fileInputRef.current.click();
                  runScan("csv");
                }}
              />
              <input ref={fileInputRef} type="file" accept=".csv" className="hidden" />
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/5">
                    <Link2 className="h-4 w-4" style={{ color: ACCENT }} />
                  </div>
                  <div className="flex-1">
                    <div className="text-[13px] text-text-primary">Paste a roster URL</div>
                    <div className="text-[11px] text-text-muted">We'll scrape your athletics directory</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2">
                  <input
                    value={urlValue}
                    onChange={(e) => setUrlValue(e.target.value)}
                    placeholder="https://cubuffs.com/roster"
                    className="flex-1 bg-transparent text-[12.5px] text-text-primary outline-none placeholder:text-text-muted"
                    onKeyDown={(e) => e.key === "Enter" && runScan("url")}
                  />
                  <button
                    type="button"
                    onClick={() => runScan("url")}
                    className="rounded-full bg-gradient-brand px-3 py-1 text-[11px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow"
                  >
                    Scrape
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {(mode === "sis" || mode === "csv" || mode === "url") && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-3"
            >
              <div className="flex items-center gap-2 text-[11.5px] text-text-secondary">
                <Loader2 className="h-3.5 w-3.5 animate-spin" style={{ color: ACCENT }} />
                {mode === "sis" ? "Scanning SIS…" : mode === "csv" ? "Parsing CSV…" : "Scraping URL…"}
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full rounded-full bg-gradient-brand"
                />
              </div>
              <div className="space-y-1.5">
                {sisLines.map((line, i) => (
                  <motion.div
                    key={`${line}-${i}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-[12px] text-text-secondary"
                  >
                    <Check className="inline h-3 w-3 mr-1.5" style={{ color: ACCENT }} strokeWidth={3} />
                    {line}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {mode === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2">
                <div className="grid h-10 w-10 place-items-center rounded-lg" style={{ background: `${ACCENT}20`, color: ACCENT }}>
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[16px] font-semibold text-text-primary">{TOTAL} athletes imported</div>
                  <div className="text-[11.5px] text-text-muted">Across 5 sports · refreshing nightly</div>
                </div>
              </div>
              <div className="space-y-1 pt-1">
                {COHORTS.map((c) => (
                  <div key={c.sport} className="flex items-center justify-between rounded-lg bg-white/[0.02] px-3 py-1.5">
                    <span className="text-[12.5px] text-text-secondary">{c.sport}</span>
                    <span className="text-[11.5px] font-mono text-text-primary">{c.n}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-4 space-y-2.5 max-h-[220px] overflow-y-auto">
                <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Imported athletes</div>
                <RosterPreview />
              </div>

              <button
                type="button"
                onClick={() => setMode("idle")}
                className="text-[11px] text-text-muted hover:text-text-secondary transition-colors underline decoration-dotted underline-offset-[3px]"
              >
                Re-import with a different method
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-3">
        <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.15em] text-text-muted">
          <BrandLogo logo={LOGOS.colorado} height={16} mono={false} />
          Connected to University of Colorado
        </div>
        <div className="text-[12.5px] text-text-secondary leading-relaxed">
          Our most connected universities use the AI scan — it keeps eligibility fresh without your
          staff touching a CSV. Graduation triggers auto-offboarding.
        </div>
        <ul className="space-y-1.5 text-[12px] text-text-secondary">
          <LiCheck>FERPA-safe field mapping</LiCheck>
          <LiCheck>Per-sport cohort views</LiCheck>
          <LiCheck>Transfer portal auto-sync</LiCheck>
        </ul>
      </div>
    </StepShell>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 3 — Policy presets (conference templates)
// ──────────────────────────────────────────────────────────────────────

const PRESETS: { id: string; label: string; rules: string[] }[] = [
  {
    id: "big12",
    label: "Big 12 standard",
    rules: [
      "Athletes may engage in video, photo, and personal-appearance NIL deals",
      "No gambling, alcohol, tobacco, cannabis, firearms, or adult-content partnerships",
      "All sponsored social posts must carry #ad or #NILPartner disclosure",
      "Individual deals above $25,000 require Athletic Director sign-off",
      "Brand must not conflict with Big 12 Conference or member-school sponsors",
      "Deals cannot reference team performance, scores, or gambling outcomes",
      "University compliance office reviews every deal in parallel (48-hr window)",
      "Athletes must maintain academic eligibility throughout deal term",
      "Third-party agents/collectives must be registered with PLAYR",
      "Compensation may not be tied to recruiting commitments",
      "Apparel deals cannot conflict with team-issued gear on game days",
      "Athletes retain right to pause or exit any deal with 7-day notice",
      "Revenue share to university athletics fund: 0% (athlete keeps 100%)",
      "Annual reporting to conference compliance committee required",
    ],
  },
  {
    id: "sec",
    label: "SEC standard",
    rules: [
      "Athletes may enter into NIL agreements for personal services and endorsements",
      "No deals with gambling operators, sportsbooks, or daily-fantasy platforms",
      "No alcohol, tobacco, vape, firearms, or adult-content brand partnerships",
      "All sponsored content must include FTC-compliant #ad disclosure",
      "Deals above $10,000 require dual approval (AD + Compliance Officer)",
      "No brand may conflict with official SEC or member-institution sponsors",
      "Athlete likeness cannot appear in materials referencing betting lines or odds",
      "University retains 72-hour review window for any new deal",
      "Athletes must remain in good academic and disciplinary standing",
      "Agents and collectives must register annually with conference office",
      "No compensation tied to enrollment, transfer, or recruiting decisions",
      "Team-mark usage in NIL content requires written university consent",
      "Game-day restrictions: no NIL activations within venue 3 hrs pre-kickoff",
      "Athlete may terminate deal at will with 14-day written notice",
      "Institutions must report aggregate NIL activity quarterly to SEC office",
      "Revenue-sharing arrangements with collectives must be publicly disclosed",
    ],
  },
  {
    id: "big10",
    label: "Big Ten standard",
    rules: [
      "All NIL activity must comply with applicable state law and NCAA bylaws",
      "No partnerships with gambling, tobacco, cannabis, firearms, or adult-content brands",
      "Alcohol partnerships limited to athletes aged 21+ and require compliance pre-approval",
      "Sponsored content must carry FTC-compliant disclosure (#ad or equivalent)",
      "Deals above $15,000 require Athletics Director review within 5 business days",
      "Brand conflicts with Big Ten or institutional partners are prohibited",
      "University compliance receives real-time notification of all new agreements",
      "Athletes must maintain full-time enrollment and minimum GPA for deal eligibility",
      "Agent/collective registration required with university and Big Ten office",
      "No compensation contingent on athletic performance, wins, or statistics",
      "Team logos and marks may only appear with written institutional consent",
      "Game-day and practice-facility activations require 14-day advance approval",
      "Athletes retain full deal earnings; no institutional revenue share",
      "Mandatory annual NIL education session for all participating athletes",
      "Institutions report summary NIL data to conference semi-annually",
    ],
  },
  {
    id: "pac12",
    label: "Pac-12 (legacy)",
    rules: [
      "Athletes may pursue endorsement, appearance, and content-creation deals",
      "No partnerships with gambling, tobacco, cannabis, or firearms brands",
      "All sponsored posts require visible #ad or #NILDeal disclosure",
      "Deals above $20,000 require compliance office pre-approval",
      "No brand conflict with university or legacy Pac-12 partners",
      "University reviews deals within a 48-hour window",
      "Athletes must be academically eligible and in good conduct standing",
      "Registered agent or collective representation encouraged but not required",
      "No pay-for-play or compensation tied to recruiting",
      "Team-mark usage only with written university permission",
      "Athletes may exit deals with 10-day written notice",
      "Institutions report aggregate NIL data annually",
    ],
  },
  {
    id: "ivy",
    label: "Ivy League",
    rules: [
      "NIL activities must not interfere with academic responsibilities",
      "No partnerships with gambling, alcohol, tobacco, cannabis, firearms, or adult-content brands",
      "All sponsored content must carry clear FTC-compliant disclosure",
      "Every deal regardless of value requires Faculty Athletics Representative (FAR) review",
      "Deals above $5,000 require Dean of Students co-approval",
      "Brand may not conflict with institutional or Ivy League partners",
      "No NIL activations that reference team name, marks, or mascots",
      "Game-day and campus-facility NIL activations strictly prohibited",
      "Athletes must maintain full-time enrollment and Ivy GPA eligibility",
      "Agent representation must be disclosed and registered with athletics",
      "No compensation tied to enrollment, recruitment, or transfer decisions",
      "No collective or booster-funded compensation structures permitted",
      "Athletes must complete annual NIL education and financial-literacy module",
      "University compliance reviews all agreements within 5 business days",
      "Athlete retains 100% of deal earnings; no institutional revenue share",
      "Quarterly reporting to Ivy League Council of Presidents",
      "Violations may result in loss of NIL eligibility for remainder of season",
      "Appeals process available through Faculty Athletics Committee",
    ],
  },
  {
    id: "custom",
    label: "Start from scratch",
    rules: [],
  },
];

function PolicyPresetsStep() {
  const [preset, setPreset] = useState("big12");
  const active = PRESETS.find((p) => p.id === preset) ?? PRESETS[0];
  const [finetuneRules, setFinetuneRules] = useState([
    { l: "Permit video, photo, appearance deals", on: true },
    { l: "Ban gambling, alcohol, tobacco, weapons", on: true },
    { l: "Require disclosure on sponsored content", on: true },
    { l: "Cap individual deals at $25k without dean review", on: true },
    { l: "Prohibit brand conflicts with school sponsors", on: false },
  ]);
  const toggle = (i: number) =>
    setFinetuneRules((rs) => rs.map((r, ri) => (ri === i ? { ...r, on: !r.on } : r)));

  return (
    <StepShell>
      <div className="space-y-5">
        <div>
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
            Start with a preset
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {PRESETS.map((p) => {
              const on = preset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPreset(p.id)}
                  className={`relative flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                    on
                      ? "border-[#A78BFA]/50 bg-[#A78BFA]/[0.08]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="text-[12.5px] text-text-primary">{p.label}</div>
                  <div className="text-[10.5px] text-text-muted">
                    {p.rules.length === 0 ? "Blank policy" : `${p.rules.length} rules baked in`}
                  </div>
                  {on && (
                    <Check className="absolute top-2 right-2 h-3 w-3" style={{ color: ACCENT }} strokeWidth={3} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
            Fine-tune
          </div>
          <div className="mt-2 space-y-2">
            {finetuneRules.map((r, i) => (
              <Switch key={r.l} checked={r.on} onChange={() => toggle(i)} label={r.l} />
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-3 max-h-[420px] overflow-y-auto">
        <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.15em] text-text-muted">
          <Sparkles className="h-3.5 w-3.5" style={{ color: ACCENT }} />
          {active.label} — {active.rules.length} rules
        </div>
        {active.rules.length > 0 ? (
          <ol className="space-y-2 list-none">
            {active.rules.map((rule, i) => (
              <li key={i} className="flex items-start gap-2 text-[12px] text-text-secondary leading-relaxed">
                <span className="shrink-0 mt-0.5 grid h-4 w-4 place-items-center rounded-full bg-white/[0.06] text-[9px] font-mono text-text-muted">
                  {i + 1}
                </span>
                {rule}
              </li>
            ))}
          </ol>
        ) : (
          <div className="text-[12.5px] text-text-muted italic">
            No preset rules. Add your own rules using the fine-tune toggles or contact us to draft a custom policy.
          </div>
        )}
      </div>
    </StepShell>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 4 — Approval rules
// ──────────────────────────────────────────────────────────────────────

function ApprovalStep() {
  const [threshold, setThreshold] = useState(5000);
  const [reviewers, setReviewers] = useState<string[]>(["AD", "Legal"]);
  const [autoApprove, setAutoApprove] = useState(true);

  const REVIEWER_OPTIONS = ["AD", "Legal", "Compliance", "Coach", "Dean"];
  const toggle = (r: string) =>
    setReviewers((rs) => (rs.includes(r) ? rs.filter((x) => x !== r) : [...rs, r]));

  return (
    <StepShell>
      <div className="space-y-5">
        <div>
          <div className="flex items-center justify-between">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
              Auto-approve deals below
            </div>
            <div className="text-[15px] font-semibold text-text-primary tabular-nums">
              ${threshold.toLocaleString()}
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={25000}
            step={500}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="mt-3 w-full accent-[#A78BFA]"
          />
          <div className="mt-2 text-[11.5px] text-text-muted">
            Deals at or below this amount skip manual review when all compliance rules pass.
          </div>
        </div>

        <div>
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
            Required reviewers above threshold
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {REVIEWER_OPTIONS.map((r) => {
              const on = reviewers.includes(r);
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => toggle(r)}
                  className={`rounded-full border px-3 py-1.5 text-[11.5px] transition-all ${
                    on
                      ? "border-[#A78BFA]/50 bg-[#A78BFA]/[0.08] text-text-primary"
                      : "border-white/10 bg-white/[0.03] text-text-secondary hover:text-text-primary hover:border-white/20"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        <Switch
          checked={autoApprove}
          onChange={() => setAutoApprove((v) => !v)}
          label="Notify athletics director on any flag"
        />
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-3">
        <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.15em] text-text-muted">
          <AlertCircle className="h-3.5 w-3.5" style={{ color: ACCENT }} />
          Escalation ladder
        </div>
        <div className="space-y-1.5 text-[12px] text-text-secondary">
          <div>1. Auto-approve under ${threshold.toLocaleString()}</div>
          <div>2. {reviewers.length} reviewers above</div>
          <div>3. Dean review on flagged categories</div>
          <div>4. AD notified on any flag</div>
        </div>
      </div>
    </StepShell>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 5 — Compliance acknowledgment
// ──────────────────────────────────────────────────────────────────────

function UniversityComplianceStep() {
  const [ackTraining, setAckTraining] = useState(false);
  const [ackPolicy, setAckPolicy] = useState(false);
  const ready = ackTraining && ackPolicy;

  return (
    <StepShell>
      <div className="space-y-4">
        <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
          Compliance & oversight
        </div>
        <p className="text-[12.5px] text-text-secondary leading-relaxed">
          PLAYR helps you document institutional review, athlete education, and sponsor obligations.
          Confirm your team understands these pillars before athletes receive sponsorship opportunities.
        </p>
        <ul className="space-y-2.5 text-[12px] text-text-secondary">
          <li className="flex gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" style={{ color: ACCENT }} />
            <span>
              <span className="text-text-primary font-medium">FERPA & directory data</span> — roster imports
              use minimum necessary fields; exports are audit-logged.
            </span>
          </li>
          <li className="flex gap-2">
            <Scale className="h-4 w-4 shrink-0 mt-0.5" style={{ color: ACCENT }} />
            <span>
              <span className="text-text-primary font-medium">State NIL + NCAA policies</span> — conference
              presets are a starting point; your counsel maintains the source of truth.
            </span>
          </li>
          <li className="flex gap-2">
            <FileWarning className="h-4 w-4 shrink-0 mt-0.5" style={{ color: ACCENT }} />
            <span>
              <span className="text-text-primary font-medium">Disclosure & conflicts</span> — athletes get
              guided disclosures; flagged deals route through your approval ladder.
            </span>
          </li>
        </ul>

        <div className="space-y-2 pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <input
              type="checkbox"
              checked={ackTraining}
              onChange={() => setAckTraining((v) => !v)}
              className="mt-1 rounded border-white/20"
            />
            <span className="text-[12px] text-text-secondary">
              Our compliance staff has reviewed or will review PLAYR&apos;s university workflows and athlete
              training materials.
            </span>
          </label>
          <label className="flex items-start gap-2.5 cursor-pointer rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <input
              type="checkbox"
              checked={ackPolicy}
              onChange={() => setAckPolicy((v) => !v)}
              className="mt-1 rounded border-white/20"
            />
            <span className="text-[12px] text-text-secondary">
              We will apply our institutional NIL policy to all approvals and retain documentation per NCAA
              and state requirements.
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
          <LiCheck>Model athlete disclosure checklist</LiCheck>
          <LiCheck>Quarterly compliance summary export</LiCheck>
          <LiCheck>NCAA Legislative Services sync (where available)</LiCheck>
        </ul>
      </div>
    </StepShell>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 6 — Reveal finale
// ──────────────────────────────────────────────────────────────────────

function RevealStep() {
  return (
    <div className="space-y-5">
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px]" style={{ background: `${ACCENT}14`, color: ACCENT, borderColor: `${ACCENT}55` }}>
          <Sparkles className="h-3 w-3" />
          Your command center is live
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-white/10 bg-ink-900/60 p-5"
      >
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Active athletes", value: "184", trend: "+12 this week" },
            { label: "Live deals", value: "32", trend: "7 pending approval" },
            { label: "Flagged", value: "1", trend: "Needs review" },
            { label: "This month's NIL", value: "$84k", trend: "Across 41 deals" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
            >
              <div className="text-[10px] uppercase tracking-[0.15em] text-text-muted">{s.label}</div>
              <div className="mt-2 text-[22px] font-semibold text-text-primary">{s.value}</div>
              <div className="text-[10.5px] text-text-muted mt-0.5">{s.trend}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-4">
          <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted">Top matches</div>
          <div className="mt-2.5 space-y-2">
            {["Marcus Jenkins · WR", "Tanisha Reed · Basketball", "Elena Martinez · Soccer"].map((n) => (
              <div key={n} className="flex items-center gap-2 text-[12px] text-text-secondary">
                <div className="grid h-6 w-6 place-items-center rounded-full bg-gradient-brand">
                  <div className="absolute inset-[1px]" />
                </div>
                {n}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-4">
          <div className="text-[11px] uppercase tracking-[0.15em] text-text-muted">Inbound sponsors</div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {[LOGOS.nike, LOGOS.adidas, LOGOS.puma].map((l) => (
              <div key={l.id} className="grid h-9 w-14 place-items-center rounded-lg border border-white/10 bg-white/[0.03]">
                <BrandLogo logo={l} height={14} mono />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────

interface OptionCardProps {
  icon: typeof Brain;
  title: string;
  subtitle: string;
  recommended?: boolean;
  onClick: () => void;
}
function OptionCard({ icon: Icon, title, subtitle, recommended, onClick }: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-left hover:border-[#A78BFA]/40 hover:bg-white/[0.04] transition-all"
    >
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#A78BFA]/[0.12]" style={{ color: ACCENT }}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className="text-[13px] text-text-primary">{title}</div>
          {recommended && (
            <span className="rounded-full px-1.5 py-0.5 text-[9.5px] font-medium" style={{ background: `${ACCENT}22`, color: ACCENT }}>
              Recommended
            </span>
          )}
        </div>
        <div className="text-[11px] text-text-muted mt-0.5">{subtitle}</div>
      </div>
      <span className="text-[11px] text-text-muted">→</span>
    </button>
  );
}

function LiCheck({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <Check className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: ACCENT }} strokeWidth={3} />
      <span>{children}</span>
    </li>
  );
}

export const UNIVERSITY_ONBOARDING_STEPS: OnboardingStep[] = [
  {
    key: "sso",
    label: "Sign in",
    description: "Use your university IdP.",
    content: <SsoStep />,
  },
  {
    key: "import",
    label: "Import roster",
    description: "AI scan, CSV, or URL.",
    content: <ImportStep />,
  },
  {
    key: "policy",
    label: "NIL policy",
    description: "Start from a conference preset.",
    content: <PolicyPresetsStep />,
  },
  {
    key: "approvals",
    label: "Approvals",
    description: "Thresholds and reviewers.",
    content: <ApprovalStep />,
  },
  {
    key: "compliance",
    label: "Compliance",
    description: "FERPA, NIL, disclosures.",
    content: <UniversityComplianceStep />,
  },
  {
    key: "reveal",
    label: "Command center",
    description: "All wired up. Finish to enter.",
    content: <RevealStep />,
  },
];
