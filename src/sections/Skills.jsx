import React from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  Container,
  Layers,
  GitBranch,
  Code2,
  Terminal,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { skillCategories } from '../data/skillsData';

const iconMap = {
  Cloud: Cloud,
  Container: Container,
  Layers: Layers,
  GitBranch: GitBranch,
  Code2: Code2,
  Terminal: Terminal,
};

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Tools & Technologies"
          subtitle="Core cloud, containerization, automation, and operating system technologies I work with."
        />

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const IconComponent = iconMap[category.icon] || Cloud;
            return (
              <motion.div
                key={category.id}
                className="glass-card skill-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
              >
                <div className="skill-card-header">
                  <div className="skill-icon-wrapper">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3 className="skill-category-title">{category.title}</h3>
                  </div>
                </div>

                <p className="skill-category-desc">{category.description}</p>

                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
