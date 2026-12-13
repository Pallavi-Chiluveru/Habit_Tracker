import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { scrollToSection, scrollToTop } from '../../utils/scroll.js';
import Button from '../Button.jsx';
import lightLogo from '../../assets/lightmodelogo.png';
import darkLogo from '../../assets/darkmodelogo.png';
import { useApp } from '../../hooks/useApp.js';

function LandingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { theme } = useApp();

  const handleHomeClick = () => {
    setMobileOpen(false);
    navigate('/');
    scrollToTop();
  };

  const handleSectionClick = (sectionId) => {
    setMobileOpen(false);
    scrollToSection(sectionId);
  };

  const handleNavigate = (path) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="hf-pub-nav">
      <div className="hf-landing__container hf-pub-nav__inner">
        <Link to="/" className="hf-pub-nav__brand" onClick={handleHomeClick}>
          <img className="hf-brand-logo" src={theme === 'dark' ? darkLogo : lightLogo} alt="HabitFlow" />
        </Link>

        <nav className="hf-pub-nav__links" aria-label="Primary navigation">
          <button type="button" className="hf-pub-nav__link" onClick={handleHomeClick}>
            Home
          </button>
          <button
            type="button"
            className="hf-pub-nav__link"
            onClick={() => handleSectionClick('features')}
          >
            Features
          </button>
          <button
            type="button"
            className="hf-pub-nav__link"
            onClick={() => handleSectionClick('about')}
          >
            About
          </button>
        </nav>

        <div className="hf-pub-nav__actions">
          <Button variant="ghost" onClick={() => handleNavigate('/login')}>
            Login
          </Button>
          <Button variant="primary" onClick={() => handleNavigate('/register')}>
            Get Started
          </Button>
        </div>

        <Button
          variant="ghost"
          icon={mobileOpen ? X : Menu}
          className="hf-pub-nav__toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        />
      </div>

      {mobileOpen && (
        <div className="hf-pub-nav__mobile" role="region" aria-label="Mobile navigation">
          <button type="button" className="hf-pub-nav__mobile-link" onClick={handleHomeClick}>
            Home
          </button>
          <button
            type="button"
            className="hf-pub-nav__mobile-link"
            onClick={() => handleSectionClick('features')}
          >
            Features
          </button>
          <button
            type="button"
            className="hf-pub-nav__mobile-link"
            onClick={() => handleSectionClick('about')}
          >
            About
          </button>
          <div className="hf-pub-nav__mobile-actions">
            <Button variant="secondary" fullWidth onClick={() => handleNavigate('/login')}>
              Login
            </Button>
            <Button variant="primary" fullWidth onClick={() => handleNavigate('/register')}>
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default LandingNavbar;
