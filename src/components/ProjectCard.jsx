import React from 'react';
import { motion } from 'framer-motion';
import { Github, CheckCircle2, FolderGit2, ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className={`glass-card project-card ${project.featured ? 'project-featured' : ''}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }} > <div className="project-card-header"> <div className="project-meta-top"> <span className="project-icon-box"> <FolderGit2 size={20} /> </span> <div className="project-badges"> <span className="badge badge-category">{project.category}</span> <span className="badge badge-role">{project.role}</span> </div> </div>  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-github-link" aria-label={`View ${project.title} on GitHub`}
          title="View GitHub Profile"
        >
          <Github size={18} />
          <span>GitHub</span>
          <ArrowUpRight size={14} />
        </a>
      </div>

      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>

      <div className="project-details">
        <h4 className="project-subheading">Implementation & Workflow</h4>
        <ul className="project-highlights">
          {project.architectureHighlights.map((item, idx) => (
            <li key={idx}>
              <CheckCircle2 size={16} className="highlight-icon" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="project-tech-footer">
        {project.techStack.map((tech) => (
          <span key={tech} className="tech-pill">
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
