// scripts/fetch-news.mjs
// Bu script, aşağıdaki SOURCES listesindeki RSS kaynaklarını okur,
// başlıkları anahtar kelimelere göre sekmelere (futbol/basketbol/teknoloji/dunya/turkiye)
// ve takım etiketlerine (besiktas/fenerbahce/galatasaray/trabzonspor) ayırır,
// data/news.json dosyasını günceller.
//
// Çalıştırma: node scripts/fetch-news.mjs
// GitHub Actions ile her gün otomatik çalışır (.github/workflows/daily-news.yml)

import { XMLParser } from "fast-xml-parser";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "data", "news.json");
const MAX_PER_CATEGORY = 12;

// --- Kaynaklar -------------------------------------------------------
// Not: NTV RSS'leri "ticari olmayan kişisel kullanım" şartıyla sunuluyor.
// Bu proje kişisel/kendi telefonun için olduğu sürece uygundur;
// başka bir yerde ticari olarak yayınlamadan önce her kaynağın kullanım
// şartlarını tekrar kontrol et.
const SOURCES = {
  futbol: [
    "https://www.ntvspor.net/rss/kategori/futbol",
    "https://www.fotospor.com/feed/rss_sondakika.xml"
  ],
  basketbol: [
    "https://www.ntvspor.net/rss/kategori/basketbol",
    "https://www.fotomac.com.tr/rss/Basketbol.xml"
  ],
  teknoloji: [
    "https://www.ntv.com.tr/teknoloji.rss",
    "https://www.webtekno.com/rss.xml",
    "https://shiftdelete.net/feed"
  ],
  dunya: [
    "https://www.ntv.com.tr/dunya.rss",
    "https://www.aa.com.tr/tr/rss/default?cat=dunya"
  ],
  turkiye: [
    "https://www.ntv.com.tr/turkiye.rss",
    "https://www.aa.com.tr/tr/rss/default?cat=guncel"
  ]
};

// Futbol/Basketbol içindeki haberi takıma göre etiketlemek için anahtar kelimeler
const TEAM_KEYWORDS = {
  besiktas: ["beşiktaş", "besiktas", "bjk"],
  fenerbahce: ["fenerbahçe", "fenerbahce", " fb "],
  galatasaray: ["galatasaray", " gs "],
  trabzonspor: ["trabzonspor", " ts "],
  "milli-futbol": ["a milli", "milli takım"],
  transfer: ["transfer"]
};

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });

function stripHtml(html = "") {
  return html
    .replace(/<!\[CDATA\[/g, "")
    .replace(/\]\]>/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(text, max = 170) {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

function guessImage(item) {
  if (item.enclosure && item.enclosure["@_url"]) return item.enclosure["@_url"];
  if (item["media:content"] && item["media:content"]["@_url"]) {
    return item["media:content"]["@_url"];
  }
  const desc = item.description || "";
  const match = /<img[^>]+src=["']([^"']+)["']/i.exec(desc);
  return match ? match[1] : undefined;
}

function detectTeam(title) {
  const lower = ` ${title.toLowerCase()} `;
  for (const [team, keywords] of Object.entries(TEAM_KEYWORDS)) {
    if (keywords.some((k) => lower.includes(k))) return team;
  }
  return "genel";
}

function sourceNameFromUrl(url) {
  const host = new URL(url).hostname.replace("www.", "");
  return host.split(".")[0];
}

async function fetchFeed(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (gunluk-haber-app RSS reader)" }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const data = parser.parse(xml);
    const items = data?.rss?.channel?.item ?? data?.feed?.entry ?? [];
    return Array.isArray(items) ? items : [items];
  } catch (err) {
    console.error(`Kaynak alınamadı: ${url} ->`, err.message);
    return [];
  }
}

async function buildCategory(catName, urls) {
  const all = [];
  for (const url of urls) {
    const items = await fetchFeed(url);
    const source = sourceNameFromUrl(url);
    for (const item of items) {
      const title = stripHtml(item.title || "");
      if (!title) continue;
      const summary = truncate(stripHtml(item.description || item.summary || ""));
      const link = item.link?.["@_href"] || item.link || url;
      all.push({
        id: `${catName}-${Buffer.from(link).toString("base64").slice(0, 10)}`,
        title,
        summary: summary || "Özet bulunamadı, detaylar için kaynağa bakabilirsin.",
        image: guessImage(item),
        source,
        url: link,
        team: catName === "futbol" || catName === "basketbol" ? detectTeam(title) : undefined,
        pubDate: item.pubDate || item.published || null
      });
    }
  }

  // Aynı habere birden fazla kaynaktan denk gelirsek başlığa göre tekilleştir
  const seen = new Set();
  const deduped = all.filter((n) => {
    const key = n.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // En yeni haberler öne gelsin
  deduped.sort((a, b) => new Date(b.pubDate || 0) - new Date(a.pubDate || 0));

  return deduped.slice(0, MAX_PER_CATEGORY);
}

async function main() {
  const categories = {};
  for (const [cat, urls] of Object.entries(SOURCES)) {
    console.log(`→ ${cat} kategorisi çekiliyor...`);
    categories[cat] = await buildCategory(cat, urls);
    console.log(`  ${categories[cat].length} haber bulundu.`);
  }

  const output = {
    updatedAt: new Date().toISOString(),
    categories
  };

  await writeFile(OUT_PATH, JSON.stringify(output, null, 2), "utf-8");
  console.log(`\n✅ data/news.json güncellendi (${OUT_PATH})`);
}

main().catch((err) => {
  console.error("Beklenmeyen hata:", err);
  process.exit(1);
});
