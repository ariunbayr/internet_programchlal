"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

const light = {
  "--text": "#14213d",
  "--muted": "#5b6577",
  "--accent": "#e0a526",
  "--card": "#ffffff",
  "--border": "#dde2e8",
  "--nav-bg": "#14213d",
  "--nav-text": "#ffffff",
  background: "#f4f6f8",
  color: "#14213d",
} as CSSProperties;

const dark = {
  "--text": "#e8ecf2",
  "--muted": "#9aa5b8",
  "--accent": "#e0a526",
  "--card": "#1a2332",
  "--border": "#2a3548",
  "--nav-bg": "#0a0f18",
  "--nav-text": "#ffffff",
  background: "#0f1520",
  color: "#e8ecf2",
} as CSSProperties;

export default function DarkMode({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={isDark ? "dark" : "light"}
      style={{ minHeight: "100vh", ...(isDark ? dark : light) }}
    >
      {children}

      <button
        className="theme-btn"
        onClick={() => setIsDark((current) => !current)}
      >
        {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </div>
  );
}