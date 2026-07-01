export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  image?: string;
  source: string;
  url: string;
  team?: string;
};

const EYEBROW: Record<string, string> = {
  besiktas: "Beşiktaş",
  fenerbahce: "Fenerbahçe",
  galatasaray: "Galatasaray",
  trabzonspor: "Trabzonspor",
  "milli-futbol": "Milli Takım",
  "milli-basketbol": "Milli Takım",
  transfer: "Transfer",
  genel: "Gündem"
};

export default function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="news-card">
      {item.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="news-card-img" src={item.image} alt="" loading="lazy" />
      )}
      <div className="news-card-body">
        {item.team && (
          <div className="news-card-eyebrow">{EYEBROW[item.team] ?? item.team}</div>
        )}
        <h2 className="news-card-title">{item.title}</h2>
        <p className="news-card-summary">{item.summary}</p>
        <div className="news-card-source">
          <span>Kaynak:</span>
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            {item.source}
          </a>
        </div>
      </div>
    </article>
  );
}
