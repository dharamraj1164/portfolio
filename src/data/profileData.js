export const profileData = {
  name: 'T Dharam Raj',
  role: 'AWS & DevOps Engineer',
  headline: 'Building Reliable Cloud Infrastructure.',
  intro:
    'AWS & DevOps Engineer with 1.2 years of professional experience in cloud infrastructure provisioning, CI/CD automation, containerization, and Infrastructure as Code.',
  location: 'Indore, Madhya Pradesh, India',
  // TODO: Replace this placeholder with your actual email address before deploying
  email: 'dharamraj1164@gmail.com',
  github: 'https://github.com/dharamraj1164',
  linkedin: 'https://linkedin.com/in/tdraj/',
  resumePath: `${import.meta.env.BASE_URL}resume.pdf`,

  about: {
    paragraphs: [
      'I am an AWS & DevOps Engineer with 1.2 years of industry experience focused on designing, automating, and maintaining dependable cloud environments. My work centers around bridging development and operations through repeatable workflows and clean infrastructure code.',
      'I work hands-on with AWS core services, Terraform for Infrastructure as Code, Docker and Kubernetes for container orchestration, and CI/CD pipelines using GitHub Actions and Jenkins. I emphasize disciplined deployment practices—such as environment separation, automated validation, and controlled production releases.',
      'Beyond day-to-day operations, I actively build end-to-end cloud and container labs to deepen my troubleshooting capabilities, improve system reliability, and stay aligned with modern DevOps engineering standards.',
    ],
    highlights: [
      {
        title: 'AWS Cloud Infrastructure',
        description:
          'Provisioning and managing scalable compute, networking, load balancing, and identity resources on AWS.',
      },
      {
        title: 'CI/CD Automation',
        description:
          'Automating build, test, container image publishing, and multi-stage deployment pipelines.',
      },
      {
        title: 'Containerization & Orchestration',
        description:
          'Packaging workloads with Docker and managing multi-service deployments with Docker Compose and Kubernetes.',
      },
      {
        title: 'Infrastructure as Code',
        description:
          'Writing modular, reusable Terraform configurations to maintain consistent Development and Production environments.',
      },
    ],
  },

  experience: [
    {
      id: 'vected-tech',
      role: 'Junior DevOps Engineer',
      company: 'Vected Technologies Pvt. Ltd.',
      duration: '1.2 Years',
      type: 'Full-Time',
      location: 'India',
      summary:
        'Contributed to cloud infrastructure management, automated build and deployment workflows, containerized application environments, and ongoing Linux server and AWS resource administration.',
      focusAreas: [
        'AWS Cloud Services & Resource Management',
        'CI/CD Pipeline Configuration & Maintenance',
        'Docker Containerization & Deployment Support',
        'Infrastructure as Code & Linux Administration',
      ],
    },
  ],

  education: [
    {
      id: 'btech-cse',
      degree: 'B.Tech – Computer Science Engineering',
      institution: 'Kalinga University, Raipur',
      graduationYear: '2025',
    },
  ],
};
