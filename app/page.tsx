"use client";

import { useEffect, useMemo, useState } from "react";
import TabBar, { TabId } from "@/components/TabBar";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import NewsCard, { NewsItem } from "@/components/NewsCard";
import { ThemeId } from "@/lib/themes";
import newsData from "@/data/news.json";

export default function Home() {
  const [tab, setTab] = useState<TabId>("turkiye");
  const [theme, setTheme] = useState<ThemeId>("gazete");

  // Kayıtlı tema tercihini yükle
  useEffect(() => {
    const saved = localStorage.getItem("gh-theme") as ThemeId | null;
    if (saved) setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("gh-theme", theme);
  }, [theme]);

  const items: NewsItem[] = useMemo(() => {
    return (newsData as any).categories?.[tab] ?? [];
  }, [tab]);

  const updatedAt = useMemo(() => {
    const raw = (newsData as any).updatedAt;
    if (!raw) return null;
    try {
      return new Date(raw).toLocaleString("tr-TR", {
        day: "2-digit",
        month: "long",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return null;
    }
  }, []);

  return (
    <>
      <header className="masthead">
        <div className="masthead-top">
          <h1 className="masthead-title">Günlük Haber</h1>
        </div>
        {updatedAt && <div className="masthead-date">Son güncelleme: {updatedAt}</div>}
      </header>

      <ThemeSwitcher active={theme} onChange={setTheme} />
      <TabBar active={tab} onChange={setTab} />

      <main className="feed">
        {items.length === 0 && (
          <div className="empty-state">Bu sekmede henüz haber yok.</div>
        )}
        {items.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </main>
    </>
  );
}
