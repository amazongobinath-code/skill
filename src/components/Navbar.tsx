import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SkillStormLogo from './SkillStormLogo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <Link to="/" className="navbar-logo">
          <SkillStormLogo size={36} />
          <span>
            Skill<span className="text-gradient">Storm</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="navbar-links">
          <li>
            <Link to="/" className={isActive('/') ? 'active' : ''}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/find-jobs" className={isActive('/find-jobs') ? 'active' : ''}>
              Find Jobs
            </Link>
          </li>
          <li>
            <Link to="/how-it-works" className={isActive('/how-it-works') ? 'active' : ''}>
              How It Works
            </Link>
          </li>
          <li>
            <Link to="/login" className={isActive('/login') ? 'active' : ''}>
              Login
            </Link>
          </li>
          <li>
            <Link to="/register" className="btn btn-primary btn-sm">
              Get Started
            </Link>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile overlay */}
      <div
        className={`mobile-nav-overlay ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile drawer */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <Link to="/" className={isActive('/') ? 'active' : ''}>
          Home
        </Link>
        <Link to="/find-jobs" className={isActive('/find-jobs') ? 'active' : ''}>
          Find Jobs
        </Link>
        <Link to="/how-it-works" className={isActive('/how-it-works') ? 'active' : ''}>
          How It Works
        </Link>
        <Link to="/login" className={isActive('/login') ? 'active' : ''}>
          Login
        </Link>
        <Link to="/register" className={isActive('/register') ? 'active' : ''}>
          Register
        </Link>
      </div>
    </nav>
  );
}
