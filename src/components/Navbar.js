import { useState, useEffect } from 'react';
import '../styles/Navbar.css';

const NAV_LINKS = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

export default function Navbar() {
  const [active, setActive]   = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const y = window.scrollY + 120;
      NAV_LINKS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y && el.offsetTop + el.offsetHeight > y) {
          setActive(id);
        }
      });
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <span className="navbar__logo" onClick={() => scrollTo('Home')}>
          Abd<span className="navbar__logo-accent">aal</span>
        </span>

        <div className="navbar__links">
          {NAV_LINKS.map((n) => (
            <span
              key={n}
              className={`navbar__link ${active === n ? 'navbar__link--active' : ''}`}
              onClick={() => scrollTo(n)}
            >
              {n}
            </span>
          ))}
        </div>

        <button className="btn-primary navbar__cta" onClick={() => scrollTo('Contact')}>
          Hire Me
        </button>

        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {menuOpen && (
        <div className="navbar__mobile-menu">
          {NAV_LINKS.map((n) => (
            <span
              key={n}
              className={`navbar__mobile-link ${active === n ? 'navbar__mobile-link--active' : ''}`}
              onClick={() => scrollTo(n)}
            >
              {n}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
}