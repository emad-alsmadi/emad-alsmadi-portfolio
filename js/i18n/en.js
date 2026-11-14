// English translations
const en = {
  // Navigation
  nav: {
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
  },

  // Theme Toggle
  theme: {
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
  },

  // Hero Section
  hero: {
    greeting: "HELLO, I'M",
    title: 'Emad Alsmadi',
    subtitle: 'Full-Stack Software Engineer',
    description:
      'I build scalable web applications, intelligent digital solutions, and modern user experiences that solve real-world problems.',
    exploreProjects: 'Explore My Projects',
    contactMe: 'Contact Me',
    downloadCV: 'Download CV',
  },

  // About Section
  about: {
    label: 'About Me',
    title: 'Who I Am',
    description1:
      "I'm a Full-Stack Software Engineer with a passion for building reliable, scalable, and user-focused web applications. With over 3 years of experience, I've had the privilege of working on diverse projects ranging from e-commerce platforms to healthcare management systems.",
    description2:
      'My expertise spans the entire development stack - from crafting responsive, accessible frontends using React and Next.js, to building robust backend APIs with Node.js and Express, to designing efficient database schemas with MongoDB.',
    description3:
      "I believe in writing clean, maintainable code and following best practices. I'm constantly learning new technologies and approaches to stay at the forefront of web development.",
    features: {
      frontend: {
        title: 'Frontend Engineering',
        desc: 'Creating beautiful, responsive interfaces',
      },
      backend: {
        title: 'Backend Development',
        desc: 'Building scalable server-side solutions',
      },
      api: {
        title: 'REST API Integration',
        desc: 'Connecting systems and services',
      },
      database: {
        title: 'Database Design',
        desc: 'Modeling efficient data structures',
      },
      auth: {
        title: 'Authentication & RBAC',
        desc: 'Securing applications with role-based access',
      },
      performance: {
        title: 'Performance Optimization',
        desc: 'Building fast, efficient applications',
      },
    },
    stats: {
      years: 'Years Experience',
      projects: 'Projects Completed',
      tech: 'Technologies',
      learning: 'Learning & Growing',
    },
  },

  // Skills Section
  skills: {
    label: 'Technical Expertise',
    title: 'Skills & Technologies',
    categories: {
      frontend: {
        title: 'Frontend Development',
        skills: [
          'HTML5',
          'CSS3',
          'JavaScript',
          'TypeScript',
          'React.js',
          'Next.js',
          'Tailwind CSS',
          'Redux Toolkit',
        ],
      },
      backend: {
        title: 'Backend Development',
        skills: [
          'Node.js',
          'Express.js',
          'REST APIs',
          'JWT Authentication',
          'Role-Based Access Control',
        ],
      },
      database: {
        title: 'Databases',
        skills: ['MongoDB', 'Mongoose', 'MySQL', 'SQL'],
      },
      tools: {
        title: 'Tools & Engineering',
        skills: [
          'Git',
          'GitHub',
          'Linux',
          'Postman',
          'ESLint',
          'Prettier',
          'Agile Development',
          'Requirements Analysis',
        ],
      },
    },
  },

  // Projects Section
  projects: {
    label: 'Portfolio',
    title: 'Featured Projects',
    filters: {
      all: 'All',
      fullstack: 'Full-Stack',
      frontend: 'Frontend',
      ecommerce: 'E-commerce',
      healthcare: 'Healthcare',
      ai: 'AI',
    },
    featured: 'Featured',
    liveDemo: 'Live Demo',
    github: 'GitHub',
    items: {
      trendvaulta: {
        category: 'E-commerce Platform',
        description:
          'A full-stack e-commerce platform featuring a customer storefront, administrative dashboard, and shared REST API.',
        features: [
          'Product Catalog',
          'Shopping Cart',
          'Order Management',
          'Payment Integration',
          'RBAC',
        ],
      },
      unijoy: {
        category: 'Events Platform',
        description:
          'A university event discovery and management platform connecting students, event hosts, and administrators.',
        features: [
          'Event Discovery',
          'Event Hosting',
          'Venue Management',
          'Role Dashboards',
          'Stripe Payments',
        ],
      },
      syrhealth: {
        category: 'Healthcare Platform',
        description:
          'A digital healthcare management platform supporting patients, doctors, administrators, secretaries, and data-entry users through dedicated role-based workflows.',
        features: [
          'Multi-Role Auth',
          'RBAC',
          'Appointments',
          'Medical Records',
          'Bilingual',
          'RTL/LTR',
        ],
      },
      ibtisama: {
        category: 'Healthcare Platform',
        description:
          'An Arabic RTL dental clinic platform that allows patients to explore services and dentists, view available appointment slots, and book appointments.',
        features: [
          'Appointment Booking',
          'Dentist Management',
          'Availability',
          'RTL Support',
        ],
      },
      lifeos: {
        category: 'AI Productivity',
        description:
          'A personal productivity and management platform designed to organize goals and track progress through a flexible hierarchy.',
        features: [
          'Goals & Objectives',
          'Task Management',
          'Habit Tracking',
          'AI Planning',
          'Bilingual',
        ],
      },
      lawaen: {
        category: 'Business Dashboard',
        description:
          'An administrative dashboard designed for analytics, internal operations, and business workflows.',
        features: ['Analytics', 'Operations', 'Business Workflows'],
      },
      dentalclinic: {
        category: 'Healthcare Platform',
        description:
          'A clinic website for booking medical appointments and managing and displaying reservations.',
        features: ['Appointment Booking', 'Reservation Management'],
      },
    },
  },

  // Experience Section
  experience: {
    label: 'Career Path',
    title: 'Professional Experience',
    current: 'Present',
    jobs: {
      llill: {
        title: 'Software Engineer / Frontend Engineer',
        company: 'llill',
        date: 'Nov 2025 – Present',
        responsibilities: [
          'Led frontend engineering for JobZine, a role-based recruitment platform.',
          'Designed permission-aware dashboards and protected routes using Next.js middleware and cookie-based sessions.',
          'Implemented Arabic/English experiences with locale-aware routing and validation.',
          'Improved SEO and page performance through server-rendering strategies and optimized asset loading.',
        ],
      },
      freelance: {
        title: 'Freelance Software Engineer',
        company: 'Freelance',
        date: 'Jan 2023 – Present',
        responsibilities: [
          'Developed web applications using React.js, Next.js, Node.js, and related backend technologies.',
          'Designed reusable frontend architectures for dashboards, booking platforms, and administrative panels.',
          'Integrated REST APIs, authentication flows, protected routing, and responsive interfaces.',
          'Improved maintainability and performance through component modularization and dynamic imports.',
        ],
      },
    },
  },

  // Education Section
  education: {
    title: 'Education',
    degree: "Bachelor's Degree in Information and Communication Engineering",
    university: 'Yarmouk Private University',
    year: '2026',
    certificationsTitle: 'Certifications',
    certifications: [
      { name: 'Developing Front-End Apps with React', issuer: 'IBM' },
      {
        name: 'Introduction to Web Development with HTML, CSS, JavaScript',
        issuer: 'IBM',
      },
      { name: 'Introduction to Computers', issuer: 'Microsoft' },
    ],
  },

  // Contact Section
  contact: {
    label: 'Get In Touch',
    title: "Let's Build Something Great Together",
    description:
      "I'm always interested in discussing new opportunities, innovative projects, and collaborations. Feel free to reach out!",
    email: 'Email',
    whatsapp: 'WhatsApp',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    ctaTitle: 'Ready to collaborate?',
    ctaDescription:
      "Let's discuss your project and see how we can work together to bring your ideas to life.",
    sendEmail: 'Send Email',
  },

  // Footer
  footer: {
    title: 'Emad Alsmadi',
    subtitle: 'Full-Stack Software Engineer',
    message:
      'Building scalable web applications and intelligent digital solutions.',
    quickLinks: 'Quick Links',
    connect: 'Connect',
    copyright: 'All rights reserved.',
    tagline: 'Crafted with precision and passion.',
  },
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = en;
} else {
  window.translations = window.translations || {};
  window.translations.en = en;
}
