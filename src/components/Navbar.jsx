import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Skills', href: '#stack' },
    { name: 'Education', href: '#college' },
    { name: 'Projects', href: '#projects' },
    { name: 'Books', href: '#books' },
    { name: 'Contact', href: '#information' }
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#" className="navbar-logo gradient-text">
          BL.
        </a>

        <ul className="navbar-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="nav-link">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 80px;
          display: flex;
          align-items: center;
          z-index: 1000;
          transition: all 0.3s ease;
          background: transparent;
        }

        .navbar-scrolled {
          background: rgba(18, 14, 24, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(196, 113, 237, 0.1);
          height: 70px;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }

        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .navbar-logo {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.5rem;
          text-decoration: none;
          letter-spacing: -1px;
        }

        .navbar-links {
          display: flex;
          list-style: none;
          gap: 2.5rem;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          color: var(--text-muted);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: color 0.3s ease;
          position: relative;
        }

        .nav-link:hover {
          color: var(--text-main);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--primary-glow), var(--primary-accent));
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        @media (max-width: 768px) {
          .navbar-links {
            gap: 1.5rem;
          }
          .navbar-container {
            padding: 0 1.5rem;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
