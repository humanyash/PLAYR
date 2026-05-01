import { Fragment, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Menu as MenuIcon, RotateCcw, X } from "lucide-react";
import PlayrLogo from "@/components/ui/Logo";
import type { Logo } from "@/lib/logos";
import { DemoProvider, useDemo } from "./DemoContext";
import { useOnboardingStatus, type OnboardingKey } from "./OnboardingContext";
import { AccessibilityProvider } from "./AccessibilityContext";
import { ShortlistProvider } from "./ShortlistContext";
import { useTheme } from "./ThemeContext";
import ThemeToggleIcon from "@/components/ui/ThemeToggleIcon";
import SettingsMenu from "./SettingsMenu";
import A11yCluster from "./A11yCluster";
import SidePanel from "./SidePanel";
import NotificationsMenu from "./NotificationsMenu";

export interface ShellNavItem {
  label: string;
  icon: ReactNode;
  to: string;
  end?: boolean;
  badge?: string;
  badgeDemo?: string;
}

export interface ShellNavGroup {
  title?: string;
  items: ShellNavItem[];
}

/** @deprecated kept for backwards-compat with layout callers; switcher UI removed */
interface WorkspaceOption {
  label: string;
  subtitle?: string;
  logo?: Logo;
  to?: string;
  onClick?: () => void;
}

interface ShellLayoutProps {
  accent: string;
  roleLabel: string;
  /** @deprecated switcher removed */
  activeLogo?: Logo;
  /** @deprecated switcher removed */
  switcherLabel?: string;
  /** @deprecated switcher removed */
  workspaces?: WorkspaceOption[];
  sidebar: ShellNavGroup[];
  notificationCount?: number;
  onboardingKey: OnboardingKey;
  onboardingHome?: string;
  /** Which role surface this shell belongs to. Drives the side panel's role-aware content. */
  role: "sponsor" | "university" | "athlete";
  /** If true, hides the right-side collapsible SidePanel (e.g. Player Studio). */
  hideSidePanel?: boolean;
}

export default function ShellLayout(props: ShellLayoutProps) {
  return (
    <AccessibilityProvider>
      <DemoProvider>
        <ShortlistProvider>
          <ShellLayoutBody {...props} />
        </ShortlistProvider>
      </DemoProvider>
    </AccessibilityProvider>
  );
}

function ShellLayoutBody({
  accent,
  sidebar,
  notificationCount,
  onboardingKey,
  role,
  hideSidePanel,
}: ShellLayoutProps) {
  const { demo, toggle } = useDemo();
  const { theme: appTheme, toggle: toggleTheme } = useTheme();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { reset: resetOnboarding } = useOnboardingStatus(onboardingKey);

  const notificationsViewAll =
    role === "athlete"
      ? "/athlete/deals"
      : role === "sponsor"
        ? "/sponsor/campaigns"
        : "/university/approvals";

  const handleReplayOnboarding = () => {
    resetOnboarding();
    navigate(`/onboard/${onboardingKey}`);
  };

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  return (
    <div className="h-screen overflow-hidden bg-ink-950 text-text-primary flex flex-col">
      <div
        aria-hidden
        className="fixed inset-x-0 top-0 h-[300px] pointer-events-none -z-0 opacity-60"
        style={{
          background: `radial-gradient(ellipse at 50% -20%, ${accent}30, transparent 70%)`,
        }}
      />

      <header className="shrink-0 z-40 border-b border-white/5 bg-ink-950/85 backdrop-blur-xl">
        <div className="flex items-center gap-3 md:gap-4 px-4 md:px-6 h-14">
          <Link
            to="/"
            aria-label="Back to PLAYR home"
            className="inline-flex items-center rounded-md px-1 py-0.5 text-text-muted hover:text-text-primary transition-opacity hover:opacity-100 opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
          >
            <PlayrLogo height={20} />
          </Link>

          <button
            type="button"
            onClick={handleReplayOnboarding}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-1.5 text-[11.5px] text-text-secondary hover:text-text-primary hover:bg-white/[0.06] hover:border-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden md:inline">Replay onboarding</span>
          </button>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggle}
              aria-pressed={demo}
              aria-label="Toggle demo data"
              className={`relative inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 ${
                demo
                  ? "border-coral-500/50 bg-coral-500/[0.18] text-white shadow-[0_0_0_1px_rgba(244,63,94,0.45),0_8px_24px_-8px_rgba(244,63,94,0.5)]"
                  : "border-white/10 bg-white/[0.02] text-text-secondary hover:text-text-primary hover:bg-white/[0.04]"
              }`}
            >
              <Sparkles className={`h-3 w-3 ${demo ? "text-coral-400" : "text-text-muted"}`} />
              <span className="hidden md:inline-block text-left min-w-[96px]">
                {demo ? "Demo data on" : "Load demo data"}
              </span>
              <span
                className={`relative h-4 w-7 shrink-0 rounded-full transition-colors ${
                  demo ? "bg-gradient-brand" : "bg-white/15"
                }`}
              >
                <motion.span
                  className="absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm"
                  initial={false}
                  animate={{ left: demo ? 14 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={appTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 text-text-muted hover:text-text-primary transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
            >
              <ThemeToggleIcon theme={appTheme} />
            </button>

            <NotificationsMenu notificationCount={notificationCount} viewAllTo={notificationsViewAll} />

            <SettingsMenu role={role} />

            <button
              type="button"
              aria-label={mobileNavOpen ? "Close nav" : "Open nav"}
              className="lg:hidden grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.02]"
              onClick={() => setMobileNavOpen((v) => !v)}
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        <aside className="hidden lg:flex flex-col w-60 shrink-0 border-r border-white/5 h-full p-4">
          <SidebarContent sidebar={sidebar} accent={accent} demo={demo} />
        </aside>

        <AnimatePresence>
          {mobileNavOpen && (
            <motion.aside
              key="mobile-aside"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden fixed inset-x-4 top-16 z-30 max-h-[calc(100vh-5rem)] overflow-y-auto rounded-2xl border border-white/10 bg-ink-900/95 backdrop-blur-xl p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
            >
              <SidebarContent sidebar={sidebar} accent={accent} demo={demo} />
            </motion.aside>
          )}
        </AnimatePresence>

        <main className="flex-1 min-w-0 overflow-y-auto custom-scroll p-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        {!hideSidePanel && !pathname.startsWith("/athlete/studio") && (
          <SidePanel role={role} accent={accent} />
        )}
      </div>
    </div>
  );
}

function SidebarContent({
  sidebar,
  accent,
  demo,
}: {
  sidebar: ShellNavGroup[];
  accent: string;
  demo: boolean;
}) {
  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="flex-1 min-h-0 overflow-y-auto custom-scroll space-y-6 pr-1">
      {sidebar.map((group, gi) => (
        <Fragment key={gi}>
          <div>
            {group.title && (
              <div className="px-3 mb-2 text-[10px] uppercase tracking-[0.15em] text-text-muted">
                {group.title}
              </div>
            )}
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end ?? false}
                  className={({ isActive }) =>
                    `group flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 ${
                      isActive
                        ? "bg-white/[0.08] text-text-primary"
                        : "text-text-secondary hover:text-text-primary hover:bg-white/[0.04]"
                    }`
                  }
                  style={({ isActive }) =>
                    isActive
                      ? {
                          boxShadow: `inset 2px 0 0 ${accent}`,
                        }
                      : undefined
                  }
                >
                  {({ isActive }) => {
                    const badge = demo ? item.badgeDemo ?? item.badge : item.badge;
                    return (
                      <>
                        <span className="shrink-0" style={{ color: isActive ? accent : undefined }}>
                          {item.icon}
                        </span>
                        <span className="flex-1 text-left">{item.label}</span>
                        {badge && (
                          <span
                            className="rounded-full bg-white/10 px-1.5 py-0.5 text-[9.5px] text-text-primary"
                            style={
                              isActive
                                ? { background: `${accent}26`, color: accent }
                                : undefined
                            }
                          >
                            {badge}
                          </span>
                        )}
                      </>
                    );
                  }}
                </NavLink>
              ))}
            </div>
          </div>
        </Fragment>
      ))}
      </div>
      <A11yCluster />
      <div className="mt-3 pt-3 border-t border-white/5 px-1.5 text-[12.5px] text-text-muted">
        A{" "}
        <a
          href="https://www.humandesign.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-dotted underline-offset-[3px] text-text-secondary hover:text-text-primary transition-colors"
        >
          Human
        </a>{" "}
        Venture
      </div>
    </div>
  );
}

export function ZeroStateCard({
  title,
  description,
  children,
  className = "",
  demo,
}: {
  title: string;
  description: string;
  children?: ReactNode;
  className?: string;
  demo: boolean;
}) {
  return (
    <div
      className={`relative rounded-2xl border border-white/5 bg-ink-800/40 backdrop-blur-xl p-6 overflow-hidden ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 dot-grid opacity-20 mix-blend-overlay pointer-events-none"
      />
      <div className="relative">
        <div className="text-[12px] uppercase tracking-[0.15em] text-text-muted">{title}</div>
        <div className="mt-1 text-[13px] text-text-secondary">{description}</div>
        <div
          className={`mt-5 transition-opacity duration-500 ${
            demo ? "opacity-100" : "opacity-50"
          }`}
        >
          {children}
        </div>
        {!demo && (
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-center pt-4 text-[11px] text-text-muted pointer-events-none">
            <span className="rounded-full border border-dashed border-white/10 bg-ink-950/60 px-2.5 py-1 backdrop-blur-sm">
              Your data will appear here
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
