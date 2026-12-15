import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Building2, Calendar, Check } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profileData } from '../data/profileData';

export default function Experience() {
  return (
    <>
      <section id="experience" className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Career"
            title="Professional Experience"
            subtitle="Industry work experience in cloud infrastructure and DevOps operations."
          />

          <div className="timeline-wrapper">
            {profileData.experience.map((exp) => (
              <motion.div
                key={exp.id}
                className="glass-card timeline-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <div className="timeline-header">
                  <div className="timeline-role-group">
                    <span className="timeline-icon">
                      <Briefcase size={20} />
                    </span>
                    <div>
                      <h3 className="timeline-role">{exp.role}</h3>
                      <p className="timeline-company">
                        <Building2 size={15} />
                        <span>{exp.company}</span>
                      </p>
                    </div>
                  </div>

                  <div className="timeline-badges">
                    <span className="badge badge-duration">
                      <Calendar size={14} />
                      <span>{exp.duration}</span>
                    </span>
                    <span className="badge badge-role">{exp.type}</span>
                  </div>
                </div>

                <p className="timeline-summary">{exp.summary}</p>

                <div className="timeline-focus">
                  <h4>Core Technical Areas</h4>
                  <ul className="focus-grid">
                    {exp.focusAreas.map((area) => (
                      <li key={area}>
                        <Check size={15} className="focus-check" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="Academic Background"
            title="Education"
            subtitle="Formal computer science foundation supporting cloud systems and software engineering."
          />

          <div className="timeline-wrapper">
            {profileData.education.map((edu) => (
              <motion.div
                key={edu.id}
                className="glass-card timeline-card education-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <div className="timeline-header">
                  <div className="timeline-role-group">
                    <span className="timeline-icon purple-accent">
                      <GraduationCap size={22} />
                    </span>
                    <div>
                      <h3 className="timeline-role">{edu.degree}</h3>
                      <p className="timeline-company">
                        <Building2 size={15} />
                        <span>{edu.institution}</span>
                      </p>
                    </div>
                  </div>

                  <div className="timeline-badges">
                    <span className="badge badge-duration">
                      <Calendar size={14} />
                      <span>Graduation Year: {edu.graduationYear}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
