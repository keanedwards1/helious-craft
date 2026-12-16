"use client";

import { useSyncExternalStore } from "react";
import { Icon, type IconName } from "@/components/ui/icon";
import {
  getThemePreference,
  setThemePreference,
  subscribeToTheme,
  THEME_PREFERENCES,
  type ThemePreference,
} from "@/lib/theme";

const OPTIONS: Record<ThemePreference, { icon: IconName; label: string; title: string }> = {
  light: { icon: "sun", label: "Light", title: "Light" },
  system: { icon: "monitor", label: "System", title: "Match system" },
  dark: { icon: "moon", label: "Dark", title: "Dark" },
};

type ThemeToggleProps = { className: string; buttonSize: "h-9 w-9" | "h-10 w-10" };

export function ThemeToggle({ className, buttonSize }: ThemeToggleProps) {
  const preference = useSyncExternalStore(subscribeToTheme, getThemePreference, () => null);

  return (
    <div className={`items-center gap-0.5 ${className}`} role="radiogroup" aria-label="Color theme">
      {THEME_PREFERENCES.map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={preference === option}
          onClick={() => setThemePreference(option)}
          className={`seg grid ${buttonSize} place-items-center rounded-[3px]`}
          title={OPTIONS[option].title}
        >
          <Icon name={OPTIONS[option].icon} className="h-4 w-4" />
          <span className="sr-only">{OPTIONS[option].label}</span>
        </button>
      ))}
    </div>
  );
}
