import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type TextSize = 1 | 2 | 3;

interface AccessibilityState {
  textSize: TextSize;
  highContrast: boolean;
  reduceMotion: boolean;
  dyslexicFont: boolean;
}

interface AccessibilityContextValue extends AccessibilityState {
  cycleTextSize: () => void;
  toggleHighContrast: () => void;
  toggleReduceMotion: () => void;
  toggleDyslexicFont: () => void;
}

const STORAGE_KEY = "playr:a11y:v1";

const defaultState: AccessibilityState = {
  textSize: 1,
  highContrast: false,
  reduceMotion: false,
  dyslexicFont: false,
};

const Ctx = createContext<AccessibilityContextValue | null>(null);

function readInitial(): AccessibilityState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<AccessibilityState>;
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AccessibilityState>(readInitial);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("data-a11y-text-size", String(state.textSize));
    root.toggleAttribute("data-a11y-high-contrast", state.highContrast);
    root.toggleAttribute("data-a11y-reduce-motion", state.reduceMotion);
    root.toggleAttribute("data-a11y-dyslexic", state.dyslexicFont);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const cycleTextSize = useCallback(() => {
    setState((s) => ({ ...s, textSize: (s.textSize === 3 ? 1 : ((s.textSize + 1) as TextSize)) }));
  }, []);

  const toggleHighContrast = useCallback(() => {
    setState((s) => ({ ...s, highContrast: !s.highContrast }));
  }, []);

  const toggleReduceMotion = useCallback(() => {
    setState((s) => ({ ...s, reduceMotion: !s.reduceMotion }));
  }, []);

  const toggleDyslexicFont = useCallback(() => {
    setState((s) => ({ ...s, dyslexicFont: !s.dyslexicFont }));
  }, []);

  const value = useMemo<AccessibilityContextValue>(
    () => ({
      ...state,
      cycleTextSize,
      toggleHighContrast,
      toggleReduceMotion,
      toggleDyslexicFont,
    }),
    [state, cycleTextSize, toggleHighContrast, toggleReduceMotion, toggleDyslexicFont],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAccessibility() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAccessibility must be used within AccessibilityProvider");
  return v;
}
