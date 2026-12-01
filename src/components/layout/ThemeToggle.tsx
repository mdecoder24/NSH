"use client";

import { Moon, Sun } from "lucide-react";
import { useLayoutEffect, useSyncExternalStore } from "react";
import { themeEvent, themeKey } from "@/config/theme";

function apply(dark: boolean) {
  const root = document.documentElement;
  if (dark) root.dataset.theme = "dark";
  else delete root.dataset.theme;
  const canvas = getComputedStyle(root).getPropertyValue("--color-canvas");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", canvas.trim());
}

function saved() {
  try {
    return localStorage.getItem(themeKey) === "dark";
  } catch {
    return false;
  }
}

function subscribe(notify: () => void) {
  const fromOtherTab = (e: StorageEvent) => {
    if (e.key !== null && e.key !== themeKey) return;
    apply(saved());
    notify();
  };
  window.addEventListener("storage", fromOtherTab);
  window.addEventListener(themeEvent, notify);
  return () => {
    window.removeEventListener("storage", fromOtherTab);
    window.removeEventListener(themeEvent, notify);
  };
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "dark",
    () => false,
  );

  // React drops attributes set before hydration if it ever re-renders the root (B-005).
  useLayoutEffect(() => {
    apply(saved());
    window.dispatchEvent(new Event(themeEvent));
  }, []);

  function toggle() {
    apply(!dark);
    try {
      localStorage.setItem(themeKey, dark ? "light" : "dark");
    } catch {
      // Storage is blocked: the choice lasts for this page only.
    }
    window.dispatchEvent(new Event(themeEvent));
  }

  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={dark}
      onClick={toggle}
      className="inline-flex size-11 items-center justify-center rounded-control text-ink transition hover:bg-mist"
    >
      <Moon size={22} strokeWidth={1.75} aria-hidden className="dark:hidden" />
      <Sun
        size={22}
        strokeWidth={1.75}
        aria-hidden
        className="hidden dark:block"
      />
    </button>
  );
}
