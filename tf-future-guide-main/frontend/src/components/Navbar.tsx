import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import '../styles/components/Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="logo">FutureGuide</div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="hamburger"></span>
        </button>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/careers"
              className={location.pathname === '/careers' ? 'active' : ''}
            >
              Explore Careers
            </Link>
          </li>
          <li>
            <Link
              to="/quiz"
              className={location.pathname === '/quiz' ? 'active' : ''}
            >
              Guidance Quiz
            </Link>
          </li>
          <li>
            <Link
              to="/universities"
              className={location.pathname === '/universities' ? 'active' : ''}
            >
              Universities
            </Link>
          </li>
          <li>
            <Link
              to="/resources"
              className={location.pathname === '/resources' ? 'active' : ''}
            >
              Resources
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={location.pathname === '/about' ? 'active' : ''}
            >
              About Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;