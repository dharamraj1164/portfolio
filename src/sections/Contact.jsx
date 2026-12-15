import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

export default function Contact() {
  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact"
          subtitle="Open to AWS & DevOps engineering opportunities, infrastructure discussions, and technical collaboration."
        />

        <motion.div
          className="glass-card contact-container"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="contact-intro">
            <h3>Let&apos;s Connect</h3>
            <p>
              Whether you are hiring for an AWS / DevOps role or want to discuss cloud
              infrastructure, Terraform, or CI/CD automation, feel free to reach out directly via
              email or connect on LinkedIn and GitHub.
            </p>
            <div className="contact-location">
              <MapPin size={16} />
              <span>{profileData.location}</span>
            </div>
          </div>

          <div className="contact-cards-grid">
            <a
              href={`mailto:${profileData.email}?subject=DevOps%20Opportunity%20%E2%80%93%20T%20Dharam%20Raj`}
              className="contact-method-card"
              aria-label="Send an email to T Dharam Raj"
            >
              <div className="contact-method-icon cyan">
                <Mail size={22} />
              </div>
              <div className="contact-method-info">
                <span className="contact-method-label">Email</span>
                <span className="contact-method-value">{profileData.email}</span>
              </div>
              <ArrowUpRight size={18} className="contact-arrow" />
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-method-card"
              aria-label="Connect on LinkedIn"
            >
              <div className="contact-method-icon blue">
                <Linkedin size={22} />
              </div>
              <div className="contact-method-info">
                <span className="contact-method-label">LinkedIn</span>
                <span className="contact-method-value">linkedin.com/in/tdraj</span>
              </div>
              <ArrowUpRight size={18} className="contact-arrow" />
            </a>

            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-method-card"
              aria-label="View GitHub Profile"
            >
              <div className="contact-method-icon purple">
                <Github size={22} />
              </div>
              <div className="contact-method-info">
                <span className="contact-method-label">GitHub</span>
                <span className="contact-method-value">github.com/dharamraj1164</span>
              </div>
              <ArrowUpRight size={18} className="contact-arrow" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
