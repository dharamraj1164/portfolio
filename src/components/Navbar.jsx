import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, FileDown } from 'lucide-react';
import { profileData } from '../data/profileData';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 140;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(navLinks[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="brand-logo"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="T Dharam Raj Home"
        >
          <span className="brand-icon">
            <Terminal size={18} />
          </span>
          <span className="brand-text">
            Dharam<span className="brand-accent">.ops</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`} onClick={(e) => handleLinkClick(e, link.id)} className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profileData.resumePath}
            download="T_Dharam_Raj_AWS_DevOps_Resume.pdf"
            className="btn btn-sm btn-outline"
            aria-label="Download Resume PDF"
          >
            <FileDown size={15} />
            <span>Resume</span>
          </a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <nav id="mobile-navigation" className="nav-mobile" aria-label="Mobile Navigation">
          <ul className="mobile-nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`} onClick={(e) => handleLinkClick(e, link.id)} className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mobile-nav-cta">
              <a
                href={profileData.resumePath}
                download="T_Dharam_Raj_AWS_DevOps_Resume.pdf"
                className="btn btn-primary btn-full"
                onClick={() => setIsOpen(false)}
              >
                <FileDown size={16} />
                <span>Download Resume</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
