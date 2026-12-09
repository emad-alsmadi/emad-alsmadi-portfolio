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
          'A complete online store for beauty, fashion and lifestyle products, delivering a seamless Arabic and English shopping experience from browsing to checkout and delivery, backed by a dashboard that gives the store team full control over products, orders, customers and sales.',
        features: [
          'Arabic & English Shopping',
          'Advanced Search & Filters',
          'Smart Recommendations',
          'Bundles & Gift Finder',
          'Wishlist & Product Reviews',
          'Secure Online Checkout',
          'Regional Shipping & Tax',
          'Order Tracking, Returns & Refunds',
          'Coupons & Promotions',
          'Content, Reports & Analytics',
        ],
      },
      unijoy: {
        category: 'Events Platform',
        description:
          'An end-to-end university events platform covering the full event journey, from publishing, approval and hall booking to ticket sales and on-site check-in, with tailored experiences for students, organizers and university administrators.',
        features: [
          'Event Discovery & Filters',
          'Online Ticket Booking & Payment',
          'Digital Tickets & Invoices',
          'Waitlist with Seat Alerts',
          'Automatic Event Reminders',
          'QR Code Check-in',
          'Conflict-free Hall Booking',
          'Organizer & Event Approvals',
          'Exportable PDF Reports',
          'Arabic, English & Dark Mode',
        ],
      },
      syrhealth: {
        category: 'Healthcare Platform',
        description:
          'A comprehensive digital healthcare ecosystem connecting patients, doctors, secretaries and administrators on a single platform. It manages the full patient journey, from finding a doctor and booking an appointment to the visit, prescription and follow-up, with strong protection for medical data privacy.',
        features: [
          'Find Doctors by Specialty & Location',
          'Appointment Booking, Schedules & Waitlist',
          'Online Medical Consultations',
          'Electronic Medical Records & Visit History',
          'Prescriptions, Lab & Radiology Orders',
          'Secretary Portal with Doctor-Set Permissions',
          'Doctor Verification & Approval',
          'Medical Library & Health Content',
          'Complaints, Notifications & Analytics',
          'Arabic & English',
        ],
      },
      ibtisama: {
        category: 'Healthcare Platform',
        description:
          'An Arabic-language digital platform for a dental clinic that lets patients explore services and dentists and book appointments in minutes, while giving reception and management clear tools to organize appointments and patients and follow the clinic\'s daily activity.',
        features: [
          'Services by Treatment Type',
          'Dentist Profiles & Ratings',
          'Live Available Time Slots',
          'Simple Online Booking',
          'Appointment Cancellation & Tracking',
          'Patient Accounts & Password Recovery',
          'Patient Testimonials',
          'Daily & Weekly Appointment Overview',
          'Reception & Admin Roles',
        ],
      },
      lifeos: {
        category: 'AI Productivity',
        description:
          'A smart personal life-management system that turns your vision and big goals into actionable plans through a flexible structure of goals, projects and tasks, powered by AI plan suggestions and dashboards that measure your progress accurately.',
        features: [
          'Vision-to-Task Goal Structure',
          'AI-Suggested Plans',
          'Ready-made Life Templates',
          'Tasks & Priorities',
          'Habit Tracking & Streaks',
          'Calendar & Notes',
          'Weighted Progress Tracking',
          'Arabic & English',
        ],
      },
      lawaen: {
        category: 'Business Dashboard',
        description:
          'A business administration dashboard that brings key metrics and operations together in one place, giving management a clear view of performance for faster decisions and helping the team run internal operations and workflows efficiently.',
        features: [
          'Performance Analytics & KPIs',
          'Internal Operations Management',
          'Workflow Organization',
        ],
      },
      dentalclinic: {
        category: 'Healthcare Platform',
        description:
          'A complete clinic website that introduces patients to the clinic\'s services and doctors and lets them book online by specialty and doctor, with a dashboard for managing doctors, patients and bookings backed by statistics.',
        features: [
          'Booking by Specialty & Doctor',
          'Doctor & Service Profiles',
          'Patient Accounts & Booking History',
          'Testimonials & FAQ',
          'Admin Dashboard with Charts',
          'Doctor, Patient & Appointment Management',
          'Direct Contact with the Clinic',
        ],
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
