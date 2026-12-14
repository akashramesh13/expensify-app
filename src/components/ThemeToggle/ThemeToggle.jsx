import React, { useEffect, useState } from "react";
import ConfirmDialog from "../ConfirmDialog/ConfirmDialog";

const STORAGE_KEY = "expensify-theme";
const LIGHT_NUDGE_KEY = "expensify-light-nudge-seen";

function normalizeStoredTheme(value) {
  if (value === "light" || value === "theme-light") return "light";
  if (
    value === "dark" ||
    value === "theme-dark" ||
    value === "theme-terminal" ||
    value === "theme-catppuccin"
  ) {
    return "dark";
  }
  if (value === "system" || value === "theme-system") return "system";
  return "system";
}

export function updateExpensifyChrome(resolvedTheme) {
  const isDark = resolvedTheme === "dark";
  const accentColor = isDark ? "#0A84FF" : "#0071E3";
  const bgColor = isDark ? "#000000" : "#FFFFFF";
  const textColor = isDark ? "#F5F5F7" : "#1D1D1F";

  document.documentElement.setAttribute("data-theme", resolvedTheme);
  document.documentElement.style.colorScheme = resolvedTheme;

  let metaThemeColor = document.querySelector("meta[name='theme-color']");
  if (!metaThemeColor) {
    metaThemeColor = document.createElement("meta");
    metaThemeColor.name = "theme-color";
    document.head.appendChild(metaThemeColor);
  }
  metaThemeColor.content = bgColor;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><rect width="100" height="100" rx="24" fill="${bgColor}" /><text x="50" y="68" font-family="monospace, system-ui, -apple-system, sans-serif" font-size="46" font-weight="900" fill="${textColor}" text-anchor="middle" letter-spacing="-2"><tspan fill="${accentColor}">&lt;</tspan>E<tspan fill="${accentColor}">/&gt;</tspan></text></svg>`;
  const blob = new Blob([svg], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  const previousUrl = link.dataset.objectUrl;
  link.href = url;
  link.dataset.objectUrl = url;
  if (previousUrl) {
    URL.revokeObjectURL(previousUrl);
  }
}

const ThemeToggle = () => {
  const [themeMode, setThemeMode] = useState(() =>
    normalizeStoredTheme(localStorage.getItem(STORAGE_KEY))
  );
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);

  const getResolvedTheme = (mode) => {
    if (mode === "light" || mode === "dark") return mode;
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  };

  useEffect(() => {
    updateExpensifyChrome(getResolvedTheme(themeMode));

    if (themeMode === "system") {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, themeMode);
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (themeMode === "system") {
        updateExpensifyChrome(getResolvedTheme("system"));
      }
    };
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, [themeMode]);

  const handleToggle = () => {
    const isSystemDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const order = isSystemDark
      ? ["system", "light", "dark"]
      : ["system", "dark", "light"];
    const nextIndex = (order.indexOf(themeMode) + 1) % order.length;
    const nextMode = order[nextIndex];
    const currentResolved = getResolvedTheme(themeMode);
    const nextResolved = getResolvedTheme(nextMode);

    const nudgeSeen = localStorage.getItem(LIGHT_NUDGE_KEY) === "1";
    if (!nudgeSeen && (currentResolved === "dark" || nextResolved === "dark")) {
      setIsThemeModalOpen(true);
      return;
    }

    setThemeMode(nextMode);
  };

  const handleChooseLightTheme = () => {
    localStorage.setItem(LIGHT_NUDGE_KEY, "1");
    setThemeMode("light");
    setIsThemeModalOpen(false);
  };

  const handleChooseDarkTheme = () => {
    localStorage.setItem(LIGHT_NUDGE_KEY, "1");
    setThemeMode("dark");
    setIsThemeModalOpen(false);
  };

  const labelMap = {
    system: "Theme: System (switch theme)",
    light: "Theme: Light (switch theme)",
    dark: "Theme: Dark (switch theme)",
  };

  return (
    <>
      <button
        type="button"
        className="theme-toggle"
        onClick={handleToggle}
        title={labelMap[themeMode]}
        aria-label={labelMap[themeMode]}
      >
        {themeMode === "system" && (
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        )}
        {themeMode === "light" && (
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        )}
        {themeMode === "dark" && (
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>

      <ConfirmDialog
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        onConfirm={handleChooseLightTheme}
        onSecondary={handleChooseDarkTheme}
        title="Use Light Theme?"
        message="Black ink on pure white paper reduces text halation, keeps typography sharper, and eases eye strain while reading. Still prefer dark mode? You can switch anytime."
        confirmText="Use Light Theme"
        cancelText="Use Dark Mode"
      />
    </>
  );
};

export default ThemeToggle;
