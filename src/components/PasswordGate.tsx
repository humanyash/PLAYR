import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowUpRight, KeyRound, Check } from "lucide-react";
import Logo from "@/components/ui/Logo";

const STORAGE_KEY = "playr_access";
const PASSWORD = "Humandesignrox!";

export default function PasswordGate({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  if (unlocked) return <>{children}</>;

  return (
    <PasswordGateScreen
      onUnlock={() => {
        try {
          window.sessionStorage.setItem(STORAGE_KEY, "true");
        } catch {
          // ignore
        }
        setUnlocked(true);
      }}
    />
  );
}

function PasswordGateScreen({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [reveal, setReveal] = useState(false);
  const [state, setState] = useState<"idle" | "error" | "success">("idle");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => inputRef.current?.focus(), 450);
    return () => window.clearTimeout(t);
  }, []);

  const attempt = () => {
    if (!value) return;
    if (value === PASSWORD) {
      setState("success");
      window.setTimeout(onUnlock, 560);
    } else {
      setState("error");
      setValue("");
      inputRef.current?.focus();
      window.setTimeout(() => setState("idle"), 900);
    }
  };

  const isError = state === "error";
  const isSuccess = state === "success";

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden bg-[#050409] text-white flex flex-col font-sans antialiased">
      {/* Layered background: noise + drifting gradient + conic halo */}
      <BackgroundField />

      <header className="relative z-10 flex items-center justify-between px-6 md:px-10 py-7">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Logo height={20} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.28em] text-white/40"
        >
          <span className="relative inline-block h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-[#F97316]" />
            <span className="absolute inset-0 rounded-full bg-[#F97316] animate-ping opacity-60" />
          </span>
          Private preview
        </motion.div>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-5 pb-16">
        <div className="w-full max-w-[460px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="space-y-9"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.26em] text-white/45">
              <KeyRound className="h-3.5 w-3.5" strokeWidth={2} style={{ color: "#F97316" }} />
              Access code required
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-[40px] md:text-[48px] leading-[1.02] font-semibold tracking-[-0.015em]">
                A closed preview of{" "}
                <span
                  className="italic"
                  style={{
                    fontFamily: "'Instrument Serif', ui-serif, Georgia, serif",
                    fontWeight: 400,
                    color: "#F97316",
                  }}
                >
                  PLAYR
                </span>
                .
              </h1>
              <p className="text-[14.5px] text-white/55 leading-relaxed max-w-[92%]">
                Enter the access code shared with you to continue into the
                platform. This build is confidential and changing daily.
              </p>
            </div>

            {/* Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                attempt();
              }}
              className="space-y-5"
            >
              {/* Input */}
              <div>
                <label
                  htmlFor="playr-access"
                  className="block text-[10.5px] uppercase tracking-[0.22em] text-white/45 mb-2.5"
                >
                  Access code
                </label>
                <motion.div
                  animate={
                    isError
                      ? { x: [0, -5, 5, -3, 3, 0] }
                      : { x: 0 }
                  }
                  transition={{ duration: 0.36, ease: "easeInOut" }}
                  className="relative"
                >
                  <input
                    ref={inputRef}
                    id="playr-access"
                    type={reveal ? "text" : "password"}
                    value={value}
                    onChange={(e) => {
                      setValue(e.target.value);
                      if (state !== "idle") setState("idle");
                    }}
                    placeholder="Enter to unlock"
                    autoComplete="current-password"
                    disabled={isSuccess}
                    aria-invalid={isError}
                    className="w-full bg-transparent text-[17px] font-medium text-white placeholder:text-white/25 outline-none pr-10 py-3 border-b transition-colors"
                    style={{
                      borderColor: isError
                        ? "rgba(239,68,68,0.85)"
                        : isSuccess
                          ? "rgba(16,185,129,0.85)"
                          : "rgba(255,255,255,0.16)",
                      letterSpacing: "0.02em",
                    }}
                    onFocus={(e) => {
                      if (state === "idle")
                        e.currentTarget.style.borderColor = "rgba(249,115,22,0.8)";
                    }}
                    onBlur={(e) => {
                      if (state === "idle")
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.16)";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setReveal((r) => !r)}
                    aria-label={reveal ? "Hide" : "Show"}
                    tabIndex={-1}
                    className="absolute right-0 bottom-3 text-white/40 hover:text-white/80 transition-colors p-1"
                  >
                    {reveal ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>

                  {/* Animated accent line on focus */}
                  <motion.div
                    aria-hidden
                    className="absolute bottom-0 left-0 h-px"
                    animate={{
                      width: isSuccess || isError ? "100%" : value ? "100%" : "0%",
                      backgroundColor: isError
                        ? "rgba(239,68,68,1)"
                        : isSuccess
                          ? "rgba(16,185,129,1)"
                          : "rgba(249,115,22,0.85)",
                    }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                </motion.div>

                {/* Status message */}
                <div className="min-h-[18px] mt-2.5">
                  <AnimatePresence mode="wait">
                    {isError && (
                      <motion.div
                        key="err"
                        initial={{ opacity: 0, y: -3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-[12px] text-red-400/90 flex items-center gap-1.5"
                      >
                        Incorrect code. Try again.
                      </motion.div>
                    )}
                    {isSuccess && (
                      <motion.div
                        key="ok"
                        initial={{ opacity: 0, y: -3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-[12px] text-emerald-400/90 flex items-center gap-1.5"
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                        Verified. Opening PLAYR…
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={!value || isSuccess}
                whileHover={value && !isSuccess ? { y: -1 } : {}}
                whileTap={value && !isSuccess ? { scale: 0.985 } : {}}
                transition={{ duration: 0.2 }}
                className="group relative w-full flex items-center justify-between rounded-full px-6 py-4 text-[14px] font-medium text-white transition-all disabled:opacity-35 disabled:cursor-not-allowed overflow-hidden"
                style={{
                  background:
                    "linear-gradient(110deg, #F97316 0%, #EA580C 38%, #B91C1C 100%)",
                  boxShadow:
                    "0 12px 40px -10px rgba(249,115,22,0.55), inset 0 1px 0 rgba(255,255,255,0.18)",
                }}
              >
                {/* Shine sweep */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 transition-all duration-700 group-hover:translate-x-[380%]"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
                    transform: "skewX(-18deg)",
                  }}
                />
                <span className="relative">
                  {isSuccess ? "Unlocking…" : "Enter PLAYR"}
                </span>
                <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white/12 group-hover:bg-white/18 transition-colors">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.button>
            </form>

            {/* Side links */}
            <div className="flex items-center justify-between pt-2 text-[11.5px] text-white/40">
              <span>Confidential — do not share.</span>
              <a
                href="mailto:access@playr.so"
                className="hover:text-white/70 transition-colors decoration-dotted underline underline-offset-[3px]"
              >
                Need access?
              </a>
            </div>
          </motion.div>
        </div>
      </main>

      <footer className="relative z-10 px-6 md:px-10 py-5 flex items-center justify-between text-[10.5px] uppercase tracking-[0.22em] text-white/30">
        <span>© {new Date().getFullYear()} PLAYR</span>
        <span>Build {BUILD_ID}</span>
        <span>A Human venture</span>
      </footer>
    </div>
  );
}

// Static build id — visual only; gives the gate a versioned feel
const BUILD_ID = "0.42.1-preview";

/**
 * Layered ambient background — soft drifting conic halo, radial bloom, and a
 * very faint dotted grid. Everything is decorative and `aria-hidden`.
 */
function BackgroundField() {
  return (
    <>
      {/* Deep radial bloom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(1100px 700px at 50% 18%, rgba(249,115,22,0.22), transparent 70%), radial-gradient(900px 560px at 50% 100%, rgba(167,139,250,0.16), transparent 70%)",
        }}
      />

      {/* Slow drifting conic halo */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-56 left-1/2 h-[620px] w-[1100px] rounded-full blur-3xl"
        style={{
          translateX: "-50%",
          background:
            "conic-gradient(from 200deg at 50% 50%, rgba(249,115,22,0.28), rgba(167,139,250,0.14), rgba(249,115,22,0.28))",
          opacity: 0.55,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 90, ease: "linear", repeat: Infinity }}
      />

      {/* Soft second halo from bottom */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[520px] w-[900px] rounded-full blur-3xl"
        style={{
          translateX: "-50%",
          background:
            "radial-gradient(circle at 50% 50%, rgba(249,115,22,0.16), transparent 65%)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
      />

      {/* Micro dot-grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 80%)",
        }}
      />

      {/* Vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </>
  );
}
