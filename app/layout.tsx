import "./globals.css";

export const metadata = {
  title: "Günlük Haber",
  description: "Futbol, Basketbol, Teknoloji, Dünya ve Türkiye gündemi tek yerde.",
  manifest: "/manifest.json",
  themeColor: "#b5121b"
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" data-theme="gazete">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        {/* Sayfa ilk yüklendiğinde localStorage'daki temayı flash olmadan uygula */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('gh-theme');
                if (t) document.documentElement.setAttribute('data-theme', t);
              } catch (e) {}
            `
          }}
        />
      </head>
      <body>
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
