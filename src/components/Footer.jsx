import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <p className="footer__logo">NewsHub</p>
        <p className="footer__text">
          &copy; {new Date().getFullYear()} NewsHub. Delivering trusted journalism for a connected world.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
