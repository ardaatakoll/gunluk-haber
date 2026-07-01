"use client";

import { THEME_ORDER, THEMES, ThemeId } from "@/lib/themes";

export default function ThemeSwitcher({
  active,
  onChange
}: {
  active: ThemeId;
  onChange: (id: ThemeId) => void;
}) {
  return (
    <div className="theme-switcher">
      {THEME_ORDER.map((id) => {
        const t = THEMES[id];
        return (
          <button
            key={id}
            className="theme-pill"
            data-active={active === id}
            onClick={() => onChange(id)}
            title={t.description}
          >
            <span>{t.emoji}</span>
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
