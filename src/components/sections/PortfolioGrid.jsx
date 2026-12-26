import portfolio from "@/data/portfolio";
import { SiteImage } from "@/components/ui/SiteImage";

export function PortfolioGrid() {
  return (
    <div className="grid grid-4">
      {portfolio.map(({ title, image, videoUrl }, i) => {
        const contents = (
          <>
            <SiteImage
              src={image}
              alt={title}
              loading="lazy"
              sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            <div className="pf-overlay">
              <div className="pf-title">{title}</div>
            </div>
          </>
        );
        return videoUrl ? (
          <a
            key={i}
            className="pf-card"
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${title}`}
          >
            {contents}
          </a>
        ) : (
          <article key={i} className="pf-card">
            {contents}
          </article>
        );
      })}
    </div>
  );
}
