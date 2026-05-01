import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggle: () => {},
  setTheme: () => {},
});

const STORAGE_KEY = "playr:theme";

function readInitial(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* ignore */
  }
  return "dark";
}

// Apply the theme class. If the browser supports the View Transitions API
// we wrap the class swap in document.startViewTransition(), which lets the
// browser cross-fade snapshots of the old and new UI — producing an
// extremely smooth, jank-free theme change. Otherwise we fall back to the
// CSS-based transitions defined in globals.css.
function applyTheme(next: Theme) {
  const root = document.documentElement;
  const set = () => {
    if (next === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }
  };
  // Respect users who prefer reduced motion — no cross-fade animation.
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  type DocWithVT = Document & {
    startViewTransition?: (cb: () => void) => { finished?: Promise<void> };
  };
  const vt = (document as DocWithVT).startViewTransition;
  if (reduceMotion || !vt) {
    set();
    return;
  }
  vt.call(document, set);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readInitial);
  const firstRender = useRef(true);

  useEffect(() => {
    // Skip view-transition on initial mount — class is applied synchronously
    // so there's nothing to animate from.
    if (firstRender.current) {
      firstRender.current = false;
      const root = document.documentElement;
      if (theme === "light") {
        root.classList.add("light");
        root.classList.remove("dark");
      } else {
        root.classList.add("dark");
        root.classList.remove("light");
      }
    } else {
      applyTheme(theme);
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, toggle, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
