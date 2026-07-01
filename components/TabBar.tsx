"use client";

export type TabId = "futbol" | "basketbol" | "teknoloji" | "dunya" | "turkiye";

const TABS: { id: TabId; label: string; emoji: string }[] = [
  { id: "futbol", label: "Futbol", emoji: "⚽" },
  { id: "basketbol", label: "Basketbol", emoji: "🏀" },
  { id: "teknoloji", label: "Teknoloji", emoji: "💻" },
  { id: "dunya", label: "Dünya", emoji: "🌍" },
  { id: "turkiye", label: "Türkiye", emoji: "🇹🇷" }
];

export default function TabBar({
  active,
  onChange
}: {
  active: TabId;
  onChange: (id: TabId) => void;
}) {
  return (
    <nav className="tab-bar">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className="tab-btn"
          data-active={active === tab.id}
          onClick={() => onChange(tab.id)}
        >
          <span>{tab.emoji}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
