"use client";

import { useEffect, useState } from "react";

export type Theme = "ios" | "dark";

const STORAGE_KEY = "marco-portfolio-v1";
const THEME_EVENT = "marco-theme-change";

export function readStoredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const current = document.documentElement.dataset.theme;
  if (current === "ios" || current === "dark") return current;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved.theme === "ios" || saved.theme === "dark") return saved.theme;
  } catch {
    /* ignore */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "ios";
}

export function applyTheme(next: Theme) {
  if (typeof window === "undefined") return;
  document.documentElement.dataset.theme = next;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...saved, v: 1, theme: next }));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: next }));
}

export function toggleTheme(): Theme {
  const next: Theme = readStoredTheme() === "dark" ? "ios" : "dark";
  applyTheme(next);
  return next;
}

export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const initial = readStoredTheme();
    document.documentElement.dataset.theme = initial;
    setTheme(initial);

    const onThemeEvent = (event: Event) => {
      const detail = (event as CustomEvent<Theme>).detail;
      if (detail === "ios" || detail === "dark") setTheme(detail);
      else setTheme(readStoredTheme());
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setTheme(readStoredTheme());
    };

    window.addEventListener(THEME_EVENT, onThemeEvent);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(THEME_EVENT, onThemeEvent);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return [theme, () => toggleTheme()];
}
