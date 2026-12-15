import React from 'react';
import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profileData } from '../data/profileData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#home" className="brand-logo">
            <span className="brand-icon">
              <Terminal size={16} />
            </span>
            <span className="brand-text">
              {profileData.name}
            </span>
          </a>
          <p className="footer-tagline">
            {profileData.role} • {profileData.location}
          </p>
        </div>

        <div className="footer-socials">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="social-icon-btn"
          >
            <Github size={18} />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="social-icon-btn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Send Email"
            className="social-icon-btn"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {currentYear} {profileData.name}. Built with React & Vite.</p>
      </div>
    </footer>
  );
}
