"use client";

import { Moon, Sun } from "lucide-react";

function setTheme(theme: "light" | "dark") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try { localStorage.theme = theme; } catch {}
}

export function ThemeToggle() {
  const base = "flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg text-sm";
  return (
    <div className="flex gap-1 rounded-xl border border-line p-1">
      <button type="button" onClick={() => setTheme("light")} className={`${base} bg-bg shadow-sm dark:bg-transparent dark:shadow-none`}>
        <Sun size={16} aria-hidden /> Light
      </button>
      <button type="button" onClick={() => setTheme("dark")} className={`${base} dark:bg-bg dark:shadow-sm`}>
        <Moon size={16} aria-hidden /> Dark
      </button>
    </div>
  );
}
