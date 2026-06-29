import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header role="banner">
      <nav className="navbar" aria-label="Main navigation">
        <div className="navbar__inner">
          <Link to="/articles" className="navbar__logo" aria-label="NewsHub — Home">
            <div className="navbar__logo-icon" aria-hidden="true">📰</div>
            <span>NewsHub</span>
            <span className="navbar__badge">LIVE</span>
          </Link>

          <div className="navbar__nav" role="list">
            <Link to="/articles" className="navbar__link" role="listitem">
              Articles
            </Link>
            <Link to="/articles?category=world" className="navbar__link" role="listitem">
              World
            </Link>
            <Link to="/articles?category=technology" className="navbar__link" role="listitem">
              Tech
            </Link>
            <Link to="/articles?category=science" className="navbar__link" role="listitem">
              Science
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
