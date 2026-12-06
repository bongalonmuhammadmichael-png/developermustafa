
"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark"
    ? "dark"
    : "light";
}

function getServerTheme(): Theme {
  return "light";
}

function subscribeToTheme(callback: () => void) {
  window.addEventListener("portfolio-theme-change", callback);

  return () => {
    window.removeEventListener("portfolio-theme-change", callback);
  };
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getTheme,
    getServerTheme
  );

  function toggleTheme() {
    const nextTheme: Theme =
      theme === "light" ? "dark" : "light";

    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);

    window.dispatchEvent(new Event("portfolio-theme-change"));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:bg-surface"
    >
      {theme === "light" ? (
        <Moon size={17} strokeWidth={1.7} aria-hidden="true" />
      ) : (
        <Sun size={17} strokeWidth={1.7} aria-hidden="true" />
      )}
    </button>
  );
}
