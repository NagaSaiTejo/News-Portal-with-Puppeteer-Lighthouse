import { Link } from 'react-router-dom';

function ArticleCard({ article }) {
  const { id, title, excerpt, author, date, category, readTime, image } = article;

  const initials = author
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2);

  return (
    <article
      className="article-card"
      data-testid={`article-card-${id}`}
    >
      <div className="article-card__image-wrapper">
        <img
          className="article-card__image"
          src={image}
          alt={title}
          loading="lazy"
          width="640"
          height="400"
        />
        <span className="article-card__category">{category}</span>
      </div>

      <div className="article-card__body">
        <div className="article-card__meta">
          <span>{author}</span>
          <span className="article-card__dot" aria-hidden="true" />
          <span>{date}</span>
        </div>

        <h2
          className="article-card__title"
          data-testid={`article-title-${id}`}
        >
          {title}
        </h2>

        <p
          className="article-card__excerpt"
          data-testid={`article-excerpt-${id}`}
        >
          {excerpt}
        </p>

        <div className="article-card__footer">
          <Link
            to={`/article/${id}`}
            className="article-card__link"
            data-testid={`article-link-${id}`}
            aria-label={`Read more about ${title}`}
          >
            Read more
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
          <span className="article-card__read-time">{readTime}</span>
        </div>
      </div>
    </article>
  );
}

export default ArticleCard;
