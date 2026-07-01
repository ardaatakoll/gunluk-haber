// Her tema bir CSS değişkeni seti. ThemeSwitcher bunu <html data-theme="..."> olarak uygular,
// globals.css içindeki [data-theme] seçicileri renkleri değiştirir.

export type ThemeId = "gazete" | "bjk" | "fb" | "gs" | "ts";

export const THEMES: Record<
  ThemeId,
  { label: string; emoji: string; description: string }
> = {
  gazete: {
    label: "Nötr",
    emoji: "📰",
    description: "Klasik gazete görünümü"
  },
  bjk: {
    label: "Beşiktaş",
    emoji: "⚫⚪",
    description: "Siyah - Beyaz"
  },
  fb: {
    label: "Fenerbahçe",
    emoji: "🟡🔵",
    description: "Sarı - Lacivert"
  },
  gs: {
    label: "Galatasaray",
    emoji: "🔴🟡",
    description: "Sarı - Kırmızı"
  },
  ts: {
    label: "Trabzonspor",
    emoji: "🟣🔵",
    description: "Bordo - Mavi"
  }
};

export const THEME_ORDER: ThemeId[] = ["gazete", "bjk", "fb", "gs", "ts"];
