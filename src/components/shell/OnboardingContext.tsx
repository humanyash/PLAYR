import { useCallback, useEffect, useState } from "react";

export type OnboardingKey = "sponsor" | "university" | "athlete";

const storageKey = (key: OnboardingKey) => `playr_onboarded_${key}`;

function readStored(key: OnboardingKey): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(storageKey(key)) === "true";
  } catch {
    return false;
  }
}

export function useOnboardingStatus(key: OnboardingKey) {
  const [onboarded, setOnboarded] = useState<boolean>(() => readStored(key));

  useEffect(() => {
    setOnboarded(readStored(key));
  }, [key]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onStorage = (e: StorageEvent) => {
      if (e.key === storageKey(key)) {
        setOnboarded(readStored(key));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);

  const complete = useCallback(() => {
    try {
      window.localStorage.setItem(storageKey(key), "true");
    } catch {
      // ignore
    }
    setOnboarded(true);
  }, [key]);

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(storageKey(key));
    } catch {
      // ignore
    }
    setOnboarded(false);
  }, [key]);

  return { onboarded, complete, reset };
}
