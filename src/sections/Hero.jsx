import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Cloud,
  Server,
  Container,
  GitBranch,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { profileData } from '../data/profileData';

const floatingIcons = [
  { Icon: Cloud, label: 'AWS', className: 'float-icon-1', delay: 0 },
  { Icon: Container, label: 'Docker & K8s', className: 'float-icon-2', delay: 0.4 },
  { Icon: GitBranch, label: 'CI/CD', className: 'float-icon-3', delay: 0.8 },
  { Icon: Server, label: 'Terraform', className: 'float-icon-4', delay: 1.2 },
  { Icon: ShieldCheck, label: 'IAM & Security', className: 'float-icon-5', delay: 1.6 },
];

export default function Hero() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="bg-grid" aria-hidden="true" />
      <div className="glow-orb glow-orb-cyan" aria-hidden="true" />
      <div className="glow-orb glow-orb-purple" aria-hidden="true" />

      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="hero-status-pill">
            <span className="status-dot" />
            <span>{profileData.role}</span>
          </div>

          <p className="hero-greeting">Hi, I&apos;m {profileData.name}</p>

          <h1 className="hero-headline">
            Building Reliable{' '}
            <span className="text-gradient">Cloud Infrastructure.</span>
          </h1>

          <p className="hero-intro">{profileData.intro}</p>

          <div className="hero-actions">
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="btn btn-primary"
            >
              <span>Explore Projects</span>
              <ArrowRight size={18} />
            </a>

            <a
              href={profileData.resumePath}
              download="T_Dharam_Raj_AWS_DevOps_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-social-row">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub Profile"
            >
              <Github size={19} />
              <span>GitHub</span>
            </a>
            <span className="social-divider">•</span>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={19} />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        >
          {floatingIcons.map(({ Icon, label, className, delay }) => (
            <motion.div
              key={label}
              className={`floating-badge ${className}`}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay,
              }}
              title={label}
            >
              <Icon size={20} />
              <span>{label}</span>
            </motion.div>
          ))}

          <div className="glass-card terminal-card">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="terminal-title">
                <Terminal size={13} /> infrastructure-pipeline.sh
              </span>
            </div>

            <div className="terminal-body">
              <div className="code-line">
                <span className="code-prompt">$</span> terraform apply -var-file=&quot;prod.tfvars&quot;
              </div>
              <div className="code-output text-cyan">
                ✓ AWS VPC, ALB, ASG &amp; Route 53 provisioned
              </div>
              <div className="code-line">
                <span className="code-prompt">$</span> docker build -t ecr/app:latest .
              </div>
              <div className="code-output text-purple">
                ✓ Pushed image to private Amazon ECR
              </div>
              <div className="code-line">
                <span className="code-prompt">$</span> kubectl get deployments -n production
              </div>
              <div className="code-output text-green">
                NAME &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;READY &nbsp;&nbsp;STATUS
                <br />
                api-gateway &nbsp;&nbsp;&nbsp;3/3 &nbsp;&nbsp;&nbsp;&nbsp;Healthy
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
