// ── Types ──────────────────────────────────────────────────────────────────

export interface ContactInfo {
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface Experience {
  company: string;
  website: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  clients?: { name: string; url: string }[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  skills: {
    label: string;
    icon: { src: string; alt: string; width: number; height: number };
  }[];
}

export interface Project {
  title: string;
  description: string;
  href: string;
  image: { src: string; alt: string; width: number; height: number };
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ResumeData {
  name: string;
  title: string;
  summary: string;
  contact: ContactInfo;
  experience: Experience[];
  education: Education[];
  skills: SkillCategory[];
  projects: Project[];
  navItems: NavItem[];
}

// ── Data ───────────────────────────────────────────────────────────────────

export const resumeData: ResumeData = {
  name: "Manal Jaber-Shehayeb",
  title: "Senior Software Engineer",
  summary:
    "Senior software developer with proven 5+ years of experience in delivering high quality interactive web applications. Known for producing pixel-perfect, cleanly coded and well documented websites. Passionate about programming and building online solutions. Previous roles include teaching and research in Physics, developing strong interpersonal, soft and technical skills.",

  contact: {
    phone: "+96171527943",
    email: "manal.jaber.dev@gmail.com",
    linkedin: "https://www.linkedin.com/in/manal-jaber/",
    github: "https://github.com/Manal-Jaber",
    location: "Lebanon",
  },

  navItems: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Education", href: "/education" },
    { label: "Skills", href: "/skills" },
    { label: "Projects", href: "/projects" },
  ],

  experience: [
    {
      company: "VML",
      website: "https://www.vml.com/",
      role: "Frontend Software Engineer",
      period: "2021 – Present",
      location: "Remote",
      description:
        "Building high quality interactive web applications for major regional and international clients. Working with modern frontend technologies to deliver pixel-perfect, responsive, and accessible web experiences.",
      highlights: [
        "Developed and maintained frontend applications for enterprise clients",
        "Built responsive, accessible web experiences with React, Next.js, and TypeScript",
        "Collaborated with cross-functional teams including designers, backend engineers, and product managers",
        "Ensured pixel-perfect implementation of design specifications",
      ],
      clients: [
        { name: "Aldar", url: "https://aldar.com/" },
        { name: "ATLP", url: "https://www.atlp.ae/" },
        { name: "FAB", url: "https://www.bankfab.com/en-ae" },
        { name: "New Murabba", url: "https://newmurabba.com/" },
        { name: "SNB", url: "https://www.alahli.com/en/pages/personal-banking" },
      ],
    },
    {
      company: "LearnOrg Global",
      website: "https://www.learnorg.global",
      role: "Full Stack Developer",
      period: "2020 – 2021",
      location: "Remote",
      description:
        "Worked as a full stack developer building an online learning platform. Developed both frontend and backend features to deliver a comprehensive educational experience.",
      highlights: [
        "Built full stack features for an online learning platform",
        "Developed RESTful APIs and integrated frontend with backend services",
        "Contributed to system architecture and database design",
      ],
    },
    {
      company: "Zaka AI",
      website: "https://zaka.ai/",
      role: "Software Developer",
      period: "2019 – 2020",
      location: "Lebanon",
      description:
        "Developed software solutions for an AI-focused company, building tools and applications for machine learning and data science workflows.",
      highlights: [
        "Built web applications supporting AI and data science workflows",
        "Developed desktop and mobile applications",
        "Worked on data-driven features and visualizations",
      ],
    },
  ],

  education: [
    {
      institution: "Lebanese University",
      degree: "Master's Degree",
      field: "Nuclear and Subatomic Physics",
      period: "2014 – 2018",
      location: "Lebanon",
      description:
        "Completed a Master's in Nuclear and Subatomic Physics. Conducted research in cosmology and taught mathematics and physics at various institutions.",
    },
  ],

  skills: [
    {
      category: "Structure & Styling",
      skills: [
        { label: "HTML", icon: { src: "/icons/html.png", alt: "HTML5", width: 48, height: 48 } },
        { label: "CSS", icon: { src: "/icons/css.png", alt: "CSS3", width: 48, height: 48 } },
        { label: "Bootstrap", icon: { src: "/icons/bootstrap.png", alt: "Bootstrap", width: 48, height: 48 } },
        { label: "Tailwind", icon: { src: "/icons/tailwind.png", alt: "Tailwind CSS", width: 48, height: 48 } },
        { label: "Material UI", icon: { src: "/icons/mui.png", alt: "Material UI", width: 48, height: 48 } },
      ],
    },
    {
      category: "Frontend",
      skills: [
        { label: "JavaScript", icon: { src: "/icons/javascript.png", alt: "JavaScript", width: 48, height: 48 } },
        { label: "TypeScript", icon: { src: "/icons/javascript.png", alt: "TypeScript", width: 48, height: 48 } },
        { label: "React", icon: { src: "/icons/react.png", alt: "React", width: 48, height: 48 } },
        { label: "Next.js", icon: { src: "/icons/next.png", alt: "Next.js", width: 48, height: 48 } },
        { label: "Angular", icon: { src: "/icons/angular.png", alt: "Angular", width: 48, height: 48 } },
        { label: "jQuery", icon: { src: "/icons/jquery.png", alt: "jQuery", width: 48, height: 48 } },
      ],
    },
    {
      category: "3D & Animation",
      skills: [
        { label: "Three.js", icon: { src: "/icons/threejs.png", alt: "Three.js", width: 48, height: 48 } },
      ],
    },
  ],

  projects: [
    {
      title: "Haunted House",
      description: "A 3D experience of a haunted house built for Halloween",
      href: "https://haunted-house-inky.vercel.app/",
      image: { src: "/img/projects/haunted-house.png", alt: "Haunted House", width: 1919, height: 941 },
    },
    {
      title: "Spiral Galaxy",
      description: "A 3D experience of a spiral galaxy combining astronomy with 3D visualization",
      href: "https://spiral-galaxy-tau.vercel.app/",
      image: { src: "/img/projects/spiral-galaxy.png", alt: "Spiral Galaxy", width: 1105, height: 727 },
    },
    {
      title: "Newton Tree",
      description: "Get your revenge on Newton for discovering gravity — an interactive 3D experience",
      href: "https://newton-tree.vercel.app/",
      image: { src: "/img/projects/newton-tree.png", alt: "Newton Tree", width: 1280, height: 943 },
    },
    {
      title: "Petstagram",
      description: "Social platform for animal lovers to share moments and pics of their pets",
      href: "#",
      image: { src: "/img/projects/petstagram.png", alt: "Petstagram", width: 355, height: 632 },
    },
    {
      title: "E-Learning",
      description: "Online learning platform for students, teachers, and administration",
      href: "#",
      image: { src: "/img/projects/e-learning.png", alt: "E-Learning", width: 1343, height: 600 },
    },
    {
      title: "All Stitches",
      description: "E-commerce website for a crochet store",
      href: "#",
      image: { src: "/img/projects/all-stiches.png", alt: "All Stitches", width: 1347, height: 625 },
    },
    {
      title: "Financial Tracker",
      description: "Financial application for company expense and income management",
      href: "#",
      image: { src: "/img/projects/financial-tracker.png", alt: "Financial Tracker", width: 1357, height: 610 },
    },
    {
      title: "Slaves to Sirens",
      description: "Portfolio website for the musical band Slaves To Sirens",
      href: "#",
      image: { src: "/img/projects/slaves-to-sirens.png", alt: "Slaves to Sirens", width: 1347, height: 625 },
    },
  ],
};
