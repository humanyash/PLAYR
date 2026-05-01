import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PlayrLogo from "@/components/ui/Logo";

interface AuthLayoutProps {
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}

export default function AuthLayout({ children, footer, wide = false }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ink-950 text-text-primary flex flex-col">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.55), rgba(244,63,94,0.15) 50%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-32 h-[560px] w-[560px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(249,115,22,0.4), rgba(244,63,94,0.2) 50%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0 1px, transparent 1px 3px)",
        }}
      />

      <header className="relative z-10 px-6 md:px-10 pt-6 md:pt-8 flex items-center justify-between">
        <Link
          to="/"
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 rounded"
        >
          <PlayrLogo />
        </Link>
        <div className="text-[12px] text-text-muted hidden md:block">
          Need help? <a className="text-text-secondary hover:text-text-primary transition-colors" href="mailto:hi@playr.app">hi@playr.app</a>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col justify-center px-5 md:px-8 py-10 md:py-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto ${wide ? "max-w-[1100px]" : "max-w-[460px]"}`}
        >
          {children}
        </motion.div>
      </main>

      <footer className="relative z-10 px-6 md:px-10 pb-8 flex items-center justify-between text-[11.5px] text-text-muted">
        <div>© {new Date().getFullYear()} PLAYR, Inc.</div>
        <div className="flex gap-5">
          <Link to="/legal/privacy" className="hover:text-text-secondary transition-colors">
            Privacy
          </Link>
          <Link to="/legal/terms" className="hover:text-text-secondary transition-colors">
            Terms
          </Link>
          <Link to="/company/contact" className="hover:text-text-secondary transition-colors">
            Contact
          </Link>
        </div>
      </footer>

      {footer}
    </div>
  );
}
