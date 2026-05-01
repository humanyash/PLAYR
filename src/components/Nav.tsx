import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import PlayrLogo from "./ui/Logo";
import { useTheme } from "./shell/ThemeContext";
import ThemeToggleIcon from "./ui/ThemeToggleIcon";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggle: toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`relative mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 md:px-8 transition-all duration-500 ${
          scrolled
            ? "mt-3 h-14 rounded-full border border-white/15 dark:bg-ink-700/55 bg-white/55 backdrop-blur-2xl shadow-[0_14px_40px_-16px_rgba(0,0,0,0.35)]"
            : "h-16"
        }`}
      >
        {scrolled && (
          <>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-6 top-[1px] h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full opacity-40"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 35%)",
              }}
            />
          </>
        )}
        <Link
          to="/"
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 rounded"
        >
          <PlayrLogo />
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="hidden md:grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-text-muted hover:text-text-primary hover:bg-white/10 hover:border-white/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
          >
            <ThemeToggleIcon theme={theme} />
          </button>
          <Link
            to="/signin"
            className="hidden md:inline-flex items-center rounded-full px-4 py-2 text-[13px] text-text-secondary hover:text-text-primary transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="group relative hidden md:inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 h-9 px-4 text-[13px] text-white bg-gradient-brand shadow-glow-sm hover:shadow-glow overflow-hidden"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out"
            />
            <span className="relative z-10">Get started</span>
            <ArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="md:hidden mx-4 mt-3 rounded-3xl border border-white/10 bg-ink-900/95 backdrop-blur-xl p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
          >
            <div className="flex flex-col gap-2 p-2">
              <Link
                to="/signin"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-text-primary hover:bg-white/10 transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-medium text-white shadow-glow-sm overflow-hidden"
              >
                <span className="relative z-10">Get started</span>
                <ArrowRight className="relative z-10 h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
