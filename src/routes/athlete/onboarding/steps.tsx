import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Camera,
  Upload,
  Mic,
  MicOff,
  Pause,
  RotateCcw,
  Sparkles,
  Shuffle,
  X,
  Star,
  Instagram,
  Youtube,
  Music2,
  ShieldCheck,
} from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import { LOGOS } from "@/lib/logos";
import { useOnboardingGate, type OnboardingStep } from "@/components/shell/OnboardingFlow";

const ACCENT = "#F97316";

function StepShell({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-5 md:grid-cols-[1fr_0.85fr] items-start">{children}</div>;
}

// ──────────────────────────────────────────────────────────────────────
// STEP 1 — Confirm identity + photo (merged)
// ──────────────────────────────────────────────────────────────────────

const FRAMES = ["Standard", "Action", "Portrait"];

function IdentityStep() {
  const [name, setName] = useState("Marcus Jenkins");
  const [jersey, setJersey] = useState("11");
  const [sport, setSport] = useState("Football · WR");
  const [year, setYear] = useState("Sophomore");
  const [hometown, setHometown] = useState("Boulder, CO");
  const [livesIn, setLivesIn] = useState("Boulder, CO");
  const [interests, setInterests] = useState("Hiking, hip-hop, heritage sneakers");
  const [dislikes, setDislikes] = useState("Cold takes, early mornings, loud commercials");
  const [bio, setBio] = useState(
    "Wide receiver who grew up running Flatirons trails and watching NFL Films with his dad. Comfortable on camera; loves storytelling and long-form content.",
  );
  const [mode, setMode] = useState<"idle" | "captured">("captured");
  const [frame, setFrame] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div className="grid gap-5 md:grid-cols-[1fr_0.72fr] items-start">
      <div className="space-y-3">
        <div className="text-[11.5px] text-text-muted">
          Pre-filled from your university bio. Edit anything that's off.
        </div>
        <Field label="Full name" value={name} onChange={setName} />
        <div className="grid grid-cols-3 gap-3">
          <Field label="Jersey #" value={jersey} onChange={setJersey} />
          <Field label="Year" value={year} onChange={setYear} />
          <Field label="Sport · Position" value={sport} onChange={setSport} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Hometown" value={hometown} onChange={setHometown} />
          <Field label="Lives in" value={livesIn} onChange={setLivesIn} />
        </div>
        <Field label="Likes / interests" value={interests} onChange={setInterests} />
        <Field label="Dislikes" value={dislikes} onChange={setDislikes} />
        <div>
          <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Bio</div>
          <div className="mt-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 focus-within:border-[#F97316]/40 transition-colors">
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full bg-transparent text-[13px] text-text-primary outline-none placeholder:text-text-muted resize-none"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <BrandLogo logo={LOGOS.colorado} height={16} mono={false} />
          <span className="text-[11px] text-text-muted">University of Colorado · Invited you to the roster</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Card photo</div>
        <AnimatePresence mode="wait">
          {mode === "idle" ? (
            <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2.5">
              <button
                type="button"
                onClick={() => setMode("captured")}
                className="w-full flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 text-left hover:border-[#F97316]/40 hover:bg-white/[0.04] transition-all"
              >
                <div className="grid h-10 w-10 place-items-center rounded-lg" style={{ background: `${ACCENT}18`, color: ACCENT }}>
                  <Camera className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="text-[13px] text-text-primary">Take a photo</div>
                  <div className="text-[11px] text-text-muted">Camera or upload</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => { fileRef.current?.click(); setMode("captured"); }}
                className="w-full flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 text-left hover:border-[#F97316]/40 hover:bg-white/[0.04] transition-all"
              >
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-white/[0.05] text-text-secondary">
                  <Upload className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="text-[13px] text-text-primary">Upload existing</div>
                  <div className="text-[11px] text-text-muted">JPG / PNG · square works best</div>
                </div>
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" />
            </motion.div>
          ) : (
            <motion.div key="captured" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
              <div
                className="relative aspect-square rounded-2xl overflow-hidden border border-white/10"
                style={{ background: `linear-gradient(145deg, ${ACCENT}33, var(--bg-surface-elevated) 60%)` }}
              >
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-[60px] font-semibold text-white/90">MJ</div>
                </div>
                <div className="absolute top-2.5 right-2.5 rounded-full bg-ink-950/60 backdrop-blur px-2 py-0.5 text-[9.5px] uppercase tracking-[0.15em] text-white">
                  {FRAMES[frame]}
                </div>
              </div>
              <div className="flex gap-1.5">
                {FRAMES.map((f, i) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFrame(i)}
                    className={`flex-1 rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                      frame === i
                        ? "border-[#F97316]/50 bg-[#F97316]/[0.08] text-text-primary"
                        : "border-white/10 bg-white/[0.03] text-text-secondary"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setMode("idle")}
                className="text-[11px] text-text-muted hover:text-text-secondary underline decoration-dotted underline-offset-[3px] transition-colors"
              >
                Change photo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 4 — Voice onboarding (4 Qs)
// ──────────────────────────────────────────────────────────────────────

// Each slot has 3 fun/abstract prompt variants + one matching AI suggestion per variant.
// User can randomize to cycle through alternates.
const VOICE_QS: { prompts: string[]; aiAnswers: string[] }[] = [
  {
    prompts: [
      "Describe yourself as a trailer for a sports doc.",
      "What would your highlight reel song be?",
      "If your game had a one-liner tagline, what is it?",
    ],
    aiAnswers: [
      "Okay so — picture this. Opens on me, eight years old, watching the Last Dance on my dad's laptop in a Boulder basement. Now cut to freshman year, me out-running the whole secondary. It's basically Friday Night Lights meets a Kendrick album.",
      "Honestly? Either Kendrick's HUMBLE. for the run-up, or Bad Bunny's Tití Me Preguntó for the pregame tunnel walk. Chappell Roan if we're being unserious. My Spotify Wrapped is chaos.",
      "Run the route. Catch the moment. Post the tweet. Then go to practice the next day like nothing happened.",
    ],
  },
  {
    prompts: [
      "Tell me about the minute everything clicked.",
      "A moment this season you wish was on loop.",
      "Describe your best play in three words.",
    ],
    aiAnswers: [
      "Third quarter vs Nebraska — slant route, safety bites, I just… bro, I blacked out for like six seconds. When I came to, I was in the end zone and my roommate was on the sideline screaming like he just watched Endgame for the first time. First college touchdown. Dad cried. I cried. Very cinema.",
      "Fourth-and-nine at ASU in overtime. Fade to the corner of the end zone, contested catch, whole bench came off the sideline like they just won a Super Bowl — or like when Messi lifted the World Cup. I had the play on loop on my phone for a week. No shame.",
      "Fade. Caught. Cooked.",
    ],
  },
  {
    prompts: [
      "Three brands that match your vibe, and why.",
      "If you could design NIL gear tomorrow, what?",
      "Who would you collab with that no one sees coming?",
    ],
    aiAnswers: [
      "Nike — obviously, that's the Jordan-energy one. New Balance — the 550s I wear literally every off-day, no notes. And Patagonia, because I grew up hiking the Flatirons with my grandpa, and their whole 'don't buy this jacket' thing kind of lives rent-free in my head.",
      "Buffs-gold varsity hoodie, topo map of the Flatirons embroidered on the sleeve, Travis Scott-style cactus patch on the chest. Drop of 200, numbered, made in Colorado. I'd wear it myself — that's the test.",
      "A local Boulder coffee roaster. Like — me, a bag of single-origin, and film study at sunrise. Everyone's doing Celsius and C4, I wanna do the A24 version of a morning-routine ad. Just a kid, a kettle, and a notebook.",
    ],
  },
  {
    prompts: [
      "Describe a video you'd watch of yourself.",
      "Behind-the-scenes or highlight reel — which are you?",
      "Pitch a 30-second ad only you could star in.",
    ],
    aiAnswers: [
      "Give me raw sideline-cam, no music, just the sound of my cleats tapping turf before a snap. Like that NFL Films stuff my dad showed me growing up — Steve Sabol narration in my head. I could watch that on loop like it's The Bear.",
      "Behind-the-scenes, easy. Highlight reels are the movie, BTS is the whole Letterboxd review. The grind is what I actually wanna show people — that's where the story is.",
      "Open on me lacing cleats in the grass — wide shot, Flatirons at sunrise. Cut to the snap, the route, the catch, boom. No dialogue. End on the swoosh, or honestly, end on me just flipping the ball to the ref like the goat Barry Sanders. Act like you've been there.",
    ],
  },
];

type RecState = "idle" | "recording" | "paused";
const WAVE_BARS = 28;
const AUTO_STOP_SEC = 30;

function VoiceStep() {
  const [current, setCurrent] = useState(0);
  const [variants, setVariants] = useState<number[]>(Array(VOICE_QS.length).fill(0));
  const [answers, setAnswers] = useState<string[]>(Array(VOICE_QS.length).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(AUTO_STOP_SEC);
  const [recState, setRecState] = useState<RecState>("idle");
  const [muted, setMuted] = useState(false);
  const [bars, setBars] = useState<number[]>(() => Array(WAVE_BARS).fill(0.12));
  const transcribeRef = useRef<number | null>(null);
  const charIdxRef = useRef(0);

  const slot = VOICE_QS[current];
  const prompt = slot.prompts[variants[current]];
  const aiAnswer = slot.aiAnswers[variants[current]];

  // Reset everything on question change or variant change.
  useEffect(() => {
    setSecondsLeft(AUTO_STOP_SEC);
    if (transcribeRef.current) {
      window.clearTimeout(transcribeRef.current);
      transcribeRef.current = null;
    }
    charIdxRef.current = 0;
    setRecState("idle");
  }, [current, variants]);

  // Countdown while recording — automatically stops at 0.
  useEffect(() => {
    if (recState !== "recording" || secondsLeft <= 0) return;
    const id = window.setTimeout(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearTimeout(id);
  }, [secondsLeft, recState]);
  useEffect(() => {
    if (secondsLeft === 0 && recState === "recording") {
      stopRecording();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  // Realistic random waveform — not sin curves. While recording, push a new
  // random amplitude every tick and shift the rest left. Paused freezes the
  // bars in place; idle settles them to a low baseline; muted keeps them tiny.
  useEffect(() => {
    if (recState !== "recording") return;
    const id = window.setInterval(() => {
      setBars((prev) => {
        const next = prev.slice(1);
        // Speech-like: bursts of louder syllables + softer gaps.
        const burst = Math.random() < 0.35 ? 0.9 : 0.55;
        const amp = muted ? 0.04 + Math.random() * 0.02 : Math.random() * burst;
        next.push(amp);
        return next;
      });
    }, 90);
    return () => window.clearInterval(id);
  }, [recState, muted]);

  // Settle bars to baseline when not actively recording.
  useEffect(() => {
    if (recState === "recording") return;
    const target = recState === "paused" ? 0.2 : 0.1;
    const id = window.setInterval(() => {
      setBars((prev) => prev.map((b) => b + (target - b) * 0.18));
    }, 90);
    return () => window.clearInterval(id);
  }, [recState]);

  const updateAnswer = (fn: (cur: string) => string) =>
    setAnswers((arr) => arr.map((a, i) => (i === current ? fn(a) : a)));

  const randomize = () =>
    setVariants((v) =>
      v.map((val, i) => (i === current ? (val + 1) % slot.prompts.length : val)),
    );

  const scheduleNextTick = () => {
    if (transcribeRef.current) window.clearTimeout(transcribeRef.current);
    if (charIdxRef.current >= aiAnswer.length) {
      transcribeRef.current = null;
      return;
    }
    // Writes ONE character at a time. Delay varies with what's being typed:
    // normal letters tick quickly, but after punctuation / word ends we linger
    // like a speaker catching their breath. Average ~14 chars/sec ≈ 2.5 wpm of
    // speech, which tracks real dictation pacing.
    const ch = aiAnswer[charIdxRef.current - 1] ?? "";
    let delay = 60 + Math.random() * 50;
    if (ch === " ") delay += 40 + Math.random() * 80;
    if (ch === "," || ch === ";" || ch === ":") delay += 200 + Math.random() * 120;
    if (ch === "." || ch === "!" || ch === "?" || ch === "—") {
      delay += 380 + Math.random() * 220;
    }

    transcribeRef.current = window.setTimeout(() => {
      charIdxRef.current = Math.min(aiAnswer.length, charIdxRef.current + 1);
      const next = aiAnswer.slice(0, charIdxRef.current);
      setAnswers((arr) => arr.map((a, i) => (i === current ? next : a)));
      scheduleNextTick();
    }, delay);
  };

  const startTranscribeLoop = () => {
    scheduleNextTick();
  };

  const record = () => {
    if (recState === "recording") return;
    if (recState === "idle") {
      charIdxRef.current = 0;
      updateAnswer(() => "");
      setSecondsLeft(AUTO_STOP_SEC);
    }
    setRecState("recording");
    if (!muted) startTranscribeLoop();
  };

  const pauseRecording = () => {
    if (recState !== "recording") return;
    setRecState("paused");
    if (transcribeRef.current) {
      window.clearTimeout(transcribeRef.current);
      transcribeRef.current = null;
    }
  };

  const stopRecording = () => {
    setRecState("idle");
    if (transcribeRef.current) {
      window.clearTimeout(transcribeRef.current);
      transcribeRef.current = null;
    }
  };

  const resetAnswer = () => {
    stopRecording();
    setSecondsLeft(AUTO_STOP_SEC);
    charIdxRef.current = 0;
    updateAnswer(() => "");
  };

  // When mute toggles while recording: stop transcription, keep the timer.
  useEffect(() => {
    if (recState !== "recording") return;
    if (muted) {
      if (transcribeRef.current) {
        window.clearTimeout(transcribeRef.current);
        transcribeRef.current = null;
      }
    } else {
      startTranscribeLoop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted, recState]);

  const timerPct = (secondsLeft / AUTO_STOP_SEC) * 100;
  const isRecording = recState === "recording";
  const isPaused = recState === "paused";

  const completed = answers.filter((a) => a.trim().length > 0).length;
  const allDone = completed === VOICE_QS.length;

  // Phase: record answers → then generate + edit tags
  const [phase, setPhase] = useState<"voice" | "tags">("voice");
  const [tags, setTags] = useState(AI_TAGS.slice());
  const [favorites, setFavorites] = useState<string[]>(["Clutch performer", "Boulder local", "Outdoor lifestyle"]);
  const [tagInput, setTagInput] = useState("");
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    if (phase !== "tags") return;
    const timers = AI_TAGS.map((_, i) =>
      window.setTimeout(() => setRevealed(i + 1), 200 + i * 80),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [phase]);

  const removeTag = (t: string) => setTags((ts) => ts.filter((x) => x !== t));
  const addCustomTag = () => {
    const v = tagInput.trim();
    if (!v) return;
    if (!tags.includes(v)) setTags((ts) => [...ts, v]);
    setTagInput("");
  };
  const toggleFav = (t: string) =>
    setFavorites((f) => (f.includes(t) ? f.filter((x) => x !== t) : [...f, t]));

  // Gate: block "Continue" until tags phase is active (all voice done) and at least 1 tag exists
  useOnboardingGate(
    phase === "voice" && !allDone,
    completed === 3 ? "Answer 1 more to continue" : `Answer ${VOICE_QS.length - completed} more to continue`,
  );

  if (phase === "tags") {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-2 text-[11.5px] text-text-muted">
          <Sparkles className="h-3.5 w-3.5" style={{ color: ACCENT }} />
          Generated from your voice answers · {revealed} of {AI_TAGS.length}
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((t, i) => {
            const fav = favorites.includes(t);
            return (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 8, scale: 0.9 }}
                animate={i < revealed ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[12px]"
                style={{
                  background: fav ? `${ACCENT}16` : "rgba(255,255,255,0.04)",
                  borderColor: fav ? `${ACCENT}55` : `${ACCENT}44`,
                  color: fav ? ACCENT : "rgba(245,243,255,0.9)",
                }}
              >
                <button type="button" onClick={() => toggleFav(t)} className="p-0.5 hover:scale-110 transition-transform">
                  <Star className="h-3 w-3" style={{ color: fav ? ACCENT : "rgba(168,161,199,0.7)" }} fill={fav ? ACCENT : "none"} strokeWidth={fav ? 0 : 2} />
                </button>
                {t}
                <button type="button" onClick={() => removeTag(t)} className="p-0.5 hover:bg-white/10 rounded-full transition-colors">
                  <X className="h-3 w-3" />
                </button>
              </motion.span>
            );
          })}
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCustomTag()}
            placeholder="Add custom tag — e.g. Weight training, Dog lover"
            className="flex-1 bg-transparent text-[13px] text-text-primary outline-none placeholder:text-text-muted"
          />
          <button type="button" onClick={addCustomTag} className="rounded-full bg-white/[0.08] hover:bg-white/[0.14] px-3 py-1 text-[11.5px] text-text-primary transition-colors">
            Add
          </button>
        </div>
        <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-4 text-[12.5px] text-text-secondary leading-relaxed">
          Star tags that define you most — they get priority weight when matching sponsors. Remove anything off, add what's missing.
        </div>
        <button
          type="button"
          onClick={() => setPhase("voice")}
          className="text-[11.5px] text-text-muted hover:text-text-secondary transition-colors underline decoration-dotted underline-offset-[3px]"
        >
          ← Back to voice answers
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-[1fr_0.8fr] items-start">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-text-muted">
            <Mic className="h-3 w-3" style={{ color: ACCENT }} />
            Q{current + 1} of {VOICE_QS.length}
          </div>
          <button
            type="button"
            onClick={randomize}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-text-secondary hover:text-text-primary hover:border-white/20 hover:bg-white/[0.06] transition-colors"
          >
            <Shuffle className="h-3 w-3" />
            Randomize
          </button>
        </div>

        <h3 className="text-[20px] md:text-[24px] font-semibold tracking-tight text-text-primary leading-tight">
          {prompt}
        </h3>

        {/* Recorder surface — timer ring, live waveform, status */}
        <div
          className="rounded-2xl border px-4 py-4 transition-colors"
          style={{
            borderColor: isRecording
              ? `${ACCENT}55`
              : isPaused
                ? "rgba(255,255,255,0.14)"
                : "rgba(255,255,255,0.08)",
            background: isRecording
              ? `${ACCENT}08`
              : "rgba(255,255,255,0.02)",
          }}
        >
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0">
              <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
                <circle cx="28" cy="28" r="24" stroke="rgba(255,255,255,0.1)" strokeWidth="3" fill="none" />
                <motion.circle
                  cx="28"
                  cy="28"
                  r="24"
                  stroke={ACCENT}
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 24}`}
                  animate={{ strokeDashoffset: (1 - timerPct / 100) * (2 * Math.PI * 24) }}
                  transition={{ duration: 0.4, ease: "linear" }}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <span className="text-[11px] font-mono tabular-nums text-text-primary">
                  {secondsLeft}s
                </span>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 text-[11px]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${isRecording ? "animate-pulse" : ""}`}
                  style={{
                    background: isRecording
                      ? ACCENT
                      : isPaused
                        ? "#f59e0b"
                        : "rgba(255,255,255,0.25)",
                  }}
                />
                <span className="text-text-secondary">
                  {isRecording && (muted ? "Muted · waveform paused" : "Recording…")}
                  {isPaused && "Paused"}
                  {recState === "idle" && "Ready to record"}
                </span>
              </div>
              <div className="mt-2 flex items-end gap-[3px] h-12">
                {bars.map((b, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-full transition-[height,background-color] duration-75 ease-out"
                    style={{
                      height: `${4 + b * 42}px`,
                      background: isRecording
                        ? muted
                          ? "rgba(255,255,255,0.2)"
                          : `${ACCENT}cc`
                        : isPaused
                          ? "rgba(245,158,11,0.55)"
                          : "rgba(255,255,255,0.18)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Record / Pause / Mute controls */}
          <div className="mt-4 flex items-center gap-2">
            {isRecording ? (
              <motion.button
                type="button"
                onClick={pauseRecording}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-1.5 text-[11.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow"
              >
                <Pause className="h-3 w-3" />
                Pause
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={record}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-1.5 text-[11.5px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow"
              >
                <Mic className="h-3 w-3" />
                {isPaused ? "Resume" : "Record"}
              </motion.button>
            )}

            {(isRecording || isPaused || answers[current]) && (
              <motion.button
                type="button"
                onClick={resetAnswer}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11.5px] text-text-secondary hover:text-text-primary hover:bg-white/[0.06] transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </motion.button>
            )}

            <div className="flex-1" />
            <button
              type="button"
              onClick={() => {
                stopRecording();
                charIdxRef.current = aiAnswer.length;
                updateAnswer(() => aiAnswer);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/40 bg-[#F97316]/[0.08] px-3 py-1.5 text-[11.5px] text-[#F97316] hover:bg-[#F97316]/[0.16] transition-colors"
            >
              <Sparkles className="h-3 w-3" />
              Use AI
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="flex items-center justify-between mb-1.5">
            <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
              Transcript
            </div>
            <div className="text-[10.5px] text-text-muted font-mono tabular-nums">
              {answers[current].length} chars
            </div>
          </div>
          <textarea
            value={answers[current]}
            onChange={(e) => updateAnswer(() => e.target.value)}
            placeholder={
              isRecording
                ? "Listening…"
                : "Press Record to transcribe, or type your own answer"
            }
            rows={4}
            readOnly={isRecording && !muted}
            className="w-full rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-[13px] text-text-primary placeholder:text-text-muted outline-none focus:border-[#F97316]/40 transition-colors resize-none"
          />
          {isRecording && !muted && (
            <span
              aria-hidden
              className="absolute right-3.5 bottom-3.5 inline-block h-3 w-0.5 bg-[#F97316] animate-pulse"
            />
          )}
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {current > 0 && (
            <button
              type="button"
              onClick={() => setCurrent((c) => c - 1)}
              className="text-[11.5px] text-text-muted hover:text-text-secondary transition-colors"
            >
              ← Previous
            </button>
          )}
          <div className="flex-1" />
          {!allDone && current < VOICE_QS.length - 1 && (
            <button
              type="button"
              onClick={() => setCurrent((c) => c + 1)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] px-3 py-1.5 text-[11.5px] text-text-primary transition-colors"
            >
              Next →
            </button>
          )}
          {allDone && (
            <motion.button
              type="button"
              onClick={() => setPhase("tags")}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[12px] font-medium text-white shadow-glow-sm hover:shadow-glow transition-shadow"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Generate my tags →
            </motion.button>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-3">
        <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">Progress</div>
        <div className="space-y-2">
          {VOICE_QS.map((qq, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              className={`w-full flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors ${
                current === i ? "bg-white/[0.05]" : "hover:bg-white/[0.03]"
              }`}
            >
              <span
                className="grid h-5 w-5 place-items-center rounded-full text-[10px] font-mono shrink-0 mt-0.5"
                style={{
                  background: answers[i] ? ACCENT : "rgba(255,255,255,0.08)",
                  color: answers[i] ? "#ffffff" : "rgba(168,161,199,0.85)",
                }}
              >
                {answers[i] ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : i + 1}
              </span>
              <span className={`text-[11.5px] leading-snug ${current === i ? "text-text-primary" : "text-text-muted"}`}>
                {qq.prompts[variants[i]]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 5 — AI Tags Generated
// ──────────────────────────────────────────────────────────────────────

const AI_TAGS = [
  "Clutch performer",
  "Boulder local",
  "Football",
  "Wide receiver",
  "Gen-Z",
  "Authentic",
  "High-energy",
  "Outdoor lifestyle",
  "Gear reviews welcome",
  "Film study",
  "Day-in-the-life",
  "Long-form capable",
];

// ──────────────────────────────────────────────────────────────────────
// STEP 7 — Connect socials
// ──────────────────────────────────────────────────────────────────────

const SOCIALS = [
  { id: "instagram", name: "Instagram", icon: Instagram, handle: "@marcusj11" },
  { id: "tiktok", name: "TikTok", icon: Music2, handle: "@marcusj11" },
  { id: "youtube", name: "YouTube", icon: Youtube, handle: "Marcus Jenkins" },
  { id: "x", name: "X (Twitter)", icon: X, handle: "@marcusj11" },
];

function SocialsStep() {
  const [connected, setConnected] = useState<string[]>([]);
  const toggle = (id: string) =>
    setConnected((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    <StepShell>
      <div className="space-y-2">
        {SOCIALS.map((s) => {
          const on = connected.includes(s.id);
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => toggle(s.id)}
              className={`w-full flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                on
                  ? "border-[#F97316]/50 bg-[#F97316]/[0.06]"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
              }`}
            >
              <div className={`grid h-10 w-10 place-items-center rounded-lg transition-colors ${
                on ? "bg-gradient-brand text-white" : "bg-white/[0.05] text-text-secondary"
              }`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] text-text-primary">{s.name}</div>
                <div className="text-[11px] text-text-muted">{on ? s.handle : "Not connected"}</div>
              </div>
              {on ? (
                <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px]" style={{ background: `${ACCENT}18`, color: ACCENT }}>
                  <Check className="h-2.5 w-2.5" strokeWidth={3} /> Connected
                </span>
              ) : (
                <span className="text-[11px] text-text-muted">Click to connect</span>
              )}
            </button>
          );
        })}
      </div>
      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-3">
        <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.15em] text-text-muted">
          <Sparkles className="h-3.5 w-3.5" style={{ color: ACCENT }} />
          Why connect?
        </div>
        <div className="text-[12.5px] text-text-secondary leading-relaxed">
          We auto-pull your latest posts for your profile, track real reach when you post sponsored
          content (for transparent reporting), and verify you're the account owner. We never post
          on your behalf.
        </div>
      </div>
    </StepShell>
  );
}

// ──────────────────────────────────────────────────────────────────────
// STEP 8 — Compliance confirm
// ──────────────────────────────────────────────────────────────────────

function ComplianceStep() {
  const [confirmed, setConfirmed] = useState(false);
  const rules = [
    "No gambling, alcohol, tobacco, or weapons deals",
    "All sponsored content tagged with #ad per NCAA rules",
    "Individual deals above $25k require dean review",
    "University compliance reviews every deal in parallel",
    "You can pause sponsorships anytime from your profile",
  ];
  return (
    <StepShell>
      <div className="space-y-3">
        <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">
          University of Colorado · NIL packet
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-2.5">
          {rules.map((r) => (
            <div key={r} className="flex items-start gap-2.5 text-[12.5px] text-text-secondary">
              <Check className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: ACCENT }} strokeWidth={3} />
              {r}
            </div>
          ))}
        </div>
        <label className="flex items-start gap-2.5 mt-4 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={() => setConfirmed((c) => !c)}
            className="mt-0.5 accent-[#F97316]"
          />
          <span className="text-[13px] text-text-primary">
            I've read and agree to these NIL rules. I understand my school reviews every deal.
          </span>
        </label>
      </div>
      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 space-y-3">
        <div className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.15em] text-text-muted">
          <ShieldCheck className="h-3.5 w-3.5" style={{ color: ACCENT }} />
          Protecting you
        </div>
        <div className="text-[12.5px] text-text-secondary leading-relaxed">
          Every deal on PLAYR passes two checks — your school's rules and brand safety. If anything
          feels off, your compliance officer is one click away.
        </div>
      </div>
    </StepShell>
  );
}


// ──────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="text-[10.5px] uppercase tracking-[0.15em] text-text-muted">{label}</div>
      <div className="mt-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 focus-within:border-[#F97316]/40 transition-colors">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-[13px] text-text-primary outline-none placeholder:text-text-muted"
        />
      </div>
    </div>
  );
}

export const ATHLETE_ONBOARDING_STEPS: OnboardingStep[] = [
  {
    key: "identity",
    label: "Confirm your info",
    description: "Pre-filled from your uni bio. Upload your card photo.",
    content: <IdentityStep />,
  },
  {
    key: "voice",
    label: "Four quick Qs",
    description: "Record answers. We'll generate tags.",
    content: <VoiceStep />,
  },
  {
    key: "socials",
    label: "Connect socials",
    description: "Verify and show real reach.",
    content: <SocialsStep />,
  },
  {
    key: "compliance",
    label: "NIL rules & finish",
    description: "Your school's playbook. Then you're in.",
    content: <ComplianceStep />,
  },
];

