import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface ShortlistContextValue {
  ids: string[];
  add: (id: string) => void;
  remove: (id: string) => void;
  toggle: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
}

const STORAGE_KEY = "playr:shortlist:v1";

const Ctx = createContext<ShortlistContextValue | null>(null);

function readInitial(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((v): v is string => typeof v === "string");
  } catch {
    return [];
  }
}

export function ShortlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(readInitial);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // ignore
    }
  }, [ids]);

  const add = useCallback((id: string) => {
    setIds((list) => (list.includes(id) ? list : [...list, id]));
  }, []);

  const remove = useCallback((id: string) => {
    setIds((list) => list.filter((x) => x !== id));
  }, []);

  const toggle = useCallback((id: string) => {
    setIds((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  }, []);

  const clear = useCallback(() => setIds([]), []);

  const has = useCallback((id: string) => ids.includes(id), [ids]);

  const value = useMemo<ShortlistContextValue>(
    () => ({ ids, add, remove, toggle, clear, has }),
    [ids, add, remove, toggle, clear, has],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShortlist() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useShortlist must be used within ShortlistProvider");
  return v;
}
