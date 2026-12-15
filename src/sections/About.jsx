import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, GitMerge, Box, FileCode2, MapPin, Briefcase } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

const pillarIcons = [Cloud, GitMerge, Box, FileCode2];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Dependable Cloud Workflows"
          subtitle="Focused on practical automation, repeatable infrastructure, and resilient deployments."
        />

        <div className="about-grid">
          <motion.div
            className="glass-card about-bio-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="about-meta-chips">
              <span className="meta-chip">
                <Briefcase size={14} /> 1.2 Years DevOps Experience
              </span>
              <span className="meta-chip">
                <MapPin size={14} /> {profileData.location}
              </span>
            </div>

            <div className="about-paragraphs">
              {profileData.about.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          </motion.div>

          <div className="about-pillars-grid">
            {profileData.about.highlights.map((item, idx) => {
              const IconComponent = pillarIcons[idx % pillarIcons.length];
              return (
                <motion.div
                  key={item.title}
                  className="glass-card pillar-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="pillar-icon">
                    <IconComponent size={20} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
