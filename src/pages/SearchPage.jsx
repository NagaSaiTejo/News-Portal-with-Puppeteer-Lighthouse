import { useSearchParams, Link } from 'react-router-dom';
import { searchArticles } from '../data/articles';
import ArticleCard from '../components/ArticleCard';

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const results = searchArticles(query);

  return (
    <main id="main-content" className="search-page">
      <div className="search-header">
        <nav aria-label="Breadcrumb">
          <p className="search-breadcrumb">
            <Link to="/articles">Home</Link> &rsaquo; Search Results
          </p>
        </nav>

        <h1 className="search-header__title">
          Search Results for{' '}
          <span data-testid="search-query-display">
            &ldquo;{query}&rdquo;
          </span>
        </h1>

        <p className="search-results-info">
          <span
            className="results-count-badge"
            data-testid="results-count"
            aria-live="polite"
            aria-atomic="true"
          >
            {results.length}
          </span>
          {results.length === 1 ? 'result found' : 'results found'}
        </p>
      </div>

      {results.length === 0 ? (
        <div className="no-results" role="status" aria-live="polite">
          <p className="no-results__icon" aria-hidden="true">🔍</p>
          <h2 className="no-results__title">No results found</h2>
          <p className="no-results__text">
            We couldn&apos;t find any articles matching <strong>&ldquo;{query}&rdquo;</strong>.
            Try a different search term or browse all articles.
          </p>
          <Link to="/articles" className="btn-primary">
            ← Browse All Articles
          </Link>
        </div>
      ) : (
        <div
          className="articles-grid"
          data-testid="search-results-list"
          role="list"
          aria-label={`Search results for ${query}`}
        >
          {results.map((article) => (
            <div key={article.id} role="listitem">
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default SearchPage;
