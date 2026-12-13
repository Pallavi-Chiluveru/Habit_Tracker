import { Link } from 'react-router-dom';
import { scrollToSection, scrollToTop } from '../../utils/scroll.js';
import lightLogo from '../../assets/lightmodelogo.png';
import darkLogo from '../../assets/darkmodelogo.png';
import { useApp } from '../../hooks/useApp.js';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const { theme } = useApp();
  return (
    <footer className="hf-pub-footer">
      <div className="hf-landing__container">
        <div className="hf-pub-footer__top">
          <div className="hf-pub-footer__brand">
            <Link to="/" className="hf-pub-nav__brand" onClick={scrollToTop}>
              <img className="hf-brand-logo" src={theme === 'dark' ? darkLogo : lightLogo} alt="HabitFlow" />
            </Link>
            <p className="hf-pub-footer__desc">
              Personal Life Management System for calm habit building, intentional daily planning,
              and steady goal progress.
            </p>
          </div>

          <nav className="hf-pub-footer__nav" aria-label="Footer navigation">
            <Link to="/" className="hf-pub-nav__link" onClick={scrollToTop}>
              Home
            </Link>
            <button
              type="button"
              className="hf-pub-nav__link"
              onClick={() => scrollToSection('features')}
            >
              Features
            </button>
            <button
              type="button"
              className="hf-pub-nav__link"
              onClick={() => scrollToSection('about')}
            >
              About
            </button>
            <Link to="/login" className="hf-pub-nav__link">
              Login
            </Link>
            <Link to="/register" className="hf-pub-nav__link">
              Get Started
            </Link>
          </nav>
        </div>

        <div className="hf-pub-footer__bottom">
          <span>&copy; {CURRENT_YEAR} HabitFlow. All rights reserved.</span>
          <span>Personal Life Management System</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
