import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

interface DemoContextValue {
  demo: boolean;
  toggle: () => void;
  setDemo: (v: boolean) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children, initial = false }: { children: ReactNode; initial?: boolean }) {
  const [demo, setDemo] = useState(initial);
  const value = useMemo<DemoContextValue>(
    () => ({ demo, setDemo, toggle: () => setDemo((v) => !v) }),
    [demo]
  );
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
