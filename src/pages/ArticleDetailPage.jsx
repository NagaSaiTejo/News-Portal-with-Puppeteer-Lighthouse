import { useParams, Link, Navigate } from 'react-router-dom';
import { getArticleById } from '../data/articles';

function ArticleDetailPage() {
  const { id } = useParams();
  const article = getArticleById(id);

  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  const {
    title,
    author,
    date,
    category,
    readTime,
    image,
    content,
    excerpt,
  } = article;

  const initials = author
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Split content into paragraphs
  const paragraphs = content.split('\n\n').filter(p => p.trim());

  return (
    <main id="main-content">
      <article className="detail-page" aria-labelledby="detail-title">
        {/* Back link */}
        <Link
          to="/articles"
          className="detail-back"
          data-testid="back-to-articles"
          aria-label="Back to articles listing"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to Articles
        </Link>

        {/* Category */}
        <span className="detail-category" aria-label={`Category: ${category}`}>
          {category}
        </span>

        {/* Title */}
        <h1
          className="detail-title"
          id="detail-title"
          data-testid="article-title"
        >
          {title}
        </h1>

        {/* Meta */}
        <div className="detail-meta" aria-label="Article metadata">
          <div
            className="detail-meta__avatar"
            aria-hidden="true"
            style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8)' }}
          >
            {initials}
          </div>
          <div className="detail-meta__info">
            <p
              className="detail-meta__author"
              data-testid="article-author"
            >
              {author}
            </p>
            <p
              className="detail-meta__date"
              data-testid="article-date"
            >
              <time dateTime={date}>{date}</time>
            </p>
          </div>
          <span className="detail-meta__read-time" aria-label={`Estimated read time: ${readTime}`}>
            ⏱ {readTime}
          </span>
        </div>

        {/* Featured Image */}
        <img
          className="detail-featured-image"
          src={image}
          alt={`Featured image for article: ${title}`}
          data-testid="article-featured-image"
          width="800"
          height="420"
          loading="eager"
        />

        {/* Content */}
        <div
          className="detail-content"
          data-testid="article-content"
          aria-label="Article content"
        >
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph.trim()}</p>
          ))}
        </div>
      </article>
    </main>
  );
}

export default ArticleDetailPage;
