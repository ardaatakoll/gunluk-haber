# Günlük Haber

Futbol, Basketbol, Teknoloji, Dünya ve Türkiye sekmeleri olan; Beşiktaş, Fenerbahçe,
Galatasaray, Trabzonspor temaları arasında geçiş yapılabilen basit bir haber PWA'sı.

## 1) Yerelde çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini aç. Telefonunda test etmek için
bilgisayar ve telefon aynı Wi-Fi'daysa `http://<bilgisayarının-ip'si>:3000` adresini kullan.

## 2) Haberleri elle güncelleme (test için)

```bash
npm run fetch-news
```

Bu komut `scripts/fetch-news.mjs` dosyasındaki RSS kaynaklarını okuyup
`data/news.json` dosyasını günceller.

## 3) GitHub'a yükleme

```bash
git init
git add .
git commit -m "ilk sürüm"
```

GitHub'da boş bir repo oluştur (örn. `gunluk-haber`), sonra:

```bash
git remote add origin https://github.com/KULLANICI_ADIN/gunluk-haber.git
git branch -M main
git push -u origin main
```

## 4) Vercel'e deploy etme (ücretsiz)

1. [vercel.com](https://vercel.com) adresine GitHub hesabınla giriş yap.
2. "Add New Project" → GitHub'daki `gunluk-haber` reposunu seç.
3. Framework otomatik "Next.js" olarak algılanır, ayar değiştirmeden "Deploy" de.
4. Birkaç dakika içinde `gunluk-haber.vercel.app` gibi bir adres verecek.

Bundan sonra `main` dalına her `git push` yaptığında (veya GitHub Actions
otomatik commit attığında) Vercel otomatik olarak yeniden deploy eder.
Ayrıca bir şey kurmana gerek yok.

## 5) Günlük otomatik güncellemeyi aktif etme

`.github/workflows/daily-news.yml` dosyası zaten repo içinde. GitHub'a push
ettiğin an otomatik olarak aktif olur; her gün **09:00 Türkiye saatinde**:

1. RSS kaynaklarından haberleri çeker,
2. `data/news.json` dosyasını günceller,
3. Bu değişikliği repoya commit + push eder,
4. Vercel bu push'u görüp siteyi otomatik yeniden yayınlar.

Elle tetiklemek istersen: GitHub reposunda **Actions** sekmesi →
"Günlük Haber Güncelleme" → **Run workflow**.

> Not: GitHub Actions cron zamanlaması bazen birkaç dakika gecikebilir
> (GitHub'ın genel bir kısıtı, senin ayarınla ilgili değil).

## 6) Telefona "uygulama" olarak ekleme (PWA)

Site yayına girdikten sonra:
- **iPhone (Safari):** Paylaş simgesi → "Ana Ekrana Ekle"
- **Android (Chrome):** Sağ üst ⋮ menüsü → "Ana ekrana ekle / Uygulama yükle"

Simge telefonda gerçek bir uygulama gibi görünür ve tam ekran açılır.

**Önemli:** `public/manifest.json` bir `icons/icon-192.png` ve `icons/icon-512.png`
bekliyor. `public/icons/icon-source.svg` dosyasını (basit bir taslak) şu adreslerden
biriyle PNG'ye çevirip aynı klasöre koy:
- https://realfavicongenerator.net
- veya bana yeni bir sohbette "bu SVG'den 192x192 ve 512x512 PNG icon üret" diyerek

## 7) Takım temalarını / renkleri değiştirmek

Renkler `app/globals.css` içinde `[data-theme="..."]` bloklarında.
Yeni bir tema eklemek istersen hem oradaki CSS değişkenlerini hem de
`lib/themes.ts` içindeki `THEMES` listesini güncelle.

## 8) Haber kaynaklarını değiştirmek / eklemek

`scripts/fetch-news.mjs` içindeki `SOURCES` objesine yeni RSS linkleri
ekleyebilir veya var olanları değiştirebilirsin. Takım tespiti
`TEAM_KEYWORDS` listesine göre yapılıyor, istersen yeni anahtar kelimeler
ekleyebilirsin (örn. oyuncu isimleri).

## Kaynak / telif notu

Bu proje haberleri **özetleyip kaynak linkiyle birlikte** gösterir, tam
metinleri kopyalamaz — `fetch-news.mjs` RSS'lerdeki kısa özet alanını kullanır.
Bazı kaynaklar (örn. NTV) RSS'lerini yalnızca **ticisel olmayan kişisel
kullanım** şartıyla sunuyor; bu proje kendi telefonun için kullandığın
sürece bu kapsamda kalır. Uygulamayı halka açık/ticari bir ürüne
dönüştürmeyi düşünürsen her kaynağın RSS kullanım şartlarını ayrıca kontrol et.
