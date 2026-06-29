import { useState, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import { articles } from '../data/articles';

function ArticlesPage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  const handleSearch = useCallback(
    (e) => {
      e.preventDefault();
      const trimmed = query.trim();
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    },
    [query, navigate]
  );

  const displayedArticles = useMemo(() => {
    if (!categoryParam) return articles;
    const lowerCategory = categoryParam.toLowerCase();
    
    if (lowerCategory === 'world') {
      return articles;
    }

    return articles.filter(
      (article) => article.category.toLowerCase() === lowerCategory
    );
  }, [categoryParam]);

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <p className="hero__eyebrow">Today's Top Stories</p>
        <h1 className="hero__title" id="hero-title">
          The World's Best<br />
          <span>News & Analysis</span>
        </h1>
        <p className="hero__subtitle">
          Stay informed with breaking stories, expert analysis, and in-depth features from around the globe.
        </p>

        {/* Search */}
        <form
          className="search-box"
          onSubmit={handleSearch}
          role="search"
          aria-label="Search articles"
        >
          <label htmlFor="search-input" className="sr-only">
            Search articles
          </label>
          <input
            id="search-input"
            className="search-box__input"
            type="search"
            placeholder="Search news, topics, authors…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            data-testid="search-input"
            aria-label="Search articles"
            autoComplete="off"
          />
          <button
            type="submit"
            className="search-box__btn"
            data-testid="search-button"
            aria-label="Submit search"
          >
            Search
          </button>
        </form>
      </section>

      {/* Article Grid */}
      <div className="page-content">
        <div className="section-header">
          <h2 className="section-title">
            {categoryParam ? `${categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)} News` : 'Latest Stories'}
          </h2>
          <span className="section-meta">{displayedArticles.length} articles</span>
        </div>

        <div
          className="articles-grid"
          data-testid="articles-list"
          role="list"
          aria-label="News articles"
        >
          {displayedArticles.map((article) => (
            <div key={article.id} role="listitem">
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default ArticlesPage;
