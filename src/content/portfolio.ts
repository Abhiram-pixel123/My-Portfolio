/**
 * Single source of truth for all personal content.
 * Edit this file to update text, links, projects and images.
 */
import attendanceImg from "@/assets/project-attendance.jpg";
import loomeImg from "@/assets/project-loome.jpg";
import navigationImg from "@/assets/project-navigation.jpg";

export const profile = {
  name: "ABHIRAM",
  disciplines: "Machine Learning • MLOps • Software Engineering",
  intro:
    "I build intelligent systems, scalable ML pipelines and digital experiences at the intersection of software engineering and machine learning.",
  email: "abhiram@example.com",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/in/",
};

export const navLinks = [
  { label: "ABOUT", href: "#about" },
  { label: "WORK", href: "#work" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

export const philosophy = [
  "I believe great engineering is not only about writing code.",
  "It's about designing systems that are intelligent, reliable and built to scale.",
];

export const about = {
  paragraphs: [
    "I'm a Computer Science engineering student focused on Machine Learning, MLOps and software engineering.",
    "I enjoy transforming ideas into practical systems — from machine learning models and data pipelines to scalable applications.",
  ],
  pillars: [
    { index: "01", label: "Machine Learning" },
    { index: "02", label: "MLOps" },
    { index: "03", label: "Software Engineering" },
    { index: "04", label: "Problem Solving" },
  ],
};

export const skillGroups = [
  { title: "LANGUAGES", items: ["Python"] },
  {
    title: "MACHINE LEARNING",
    items: ["Scikit-learn", "Pandas", "NumPy", "TensorFlow", "PyTorch"],
  },
  {
    title: "MLOPS / DEVOPS",
    items: ["Docker", "Kubernetes", "Git", "GitHub Actions", "Linux", "CI/CD", "MLflow"],
  },
  { title: "WEB / BACKEND", items: ["FastAPI", "REST APIs", "PostgreSQL"] },
  { title: "CLOUD / INFRASTRUCTURE", items: ["AWS", "Azure", "GCP"] },
];

export type Project = {
  index: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Intelligent Campus Attendance System",
    description:
      "BLE + biometric-based attendance platform with real-time verification and analytics.",
    stack: ["Python", "BLE", "FastAPI", "PostgreSQL", "Docker"],
    image: attendanceImg,
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    index: "02",
    title: "Loome",
    description:
      "AI-powered fashion marketplace connecting customers with verified independent designers and tailors.",
    stack: ["React", "Python", "Recommenders", "AWS"],
    image: loomeImg,
    github: "https://github.com/",
    demo: "https://example.com/",
  },
  {
    index: "03",
    title: "Campus Navigation System",
    description:
      "A smart navigation platform designed to help students navigate large university campuses.",
    stack: ["TypeScript", "Graph Search", "Maps", "PWA"],
    image: navigationImg,
    github: "https://github.com/",
    demo: "https://example.com/",
  },
];

export const timeline = [
  { year: "2024", text: "Started building my foundation in Computer Science" },
  { year: "2025", text: "Strengthened programming, DSA and software engineering skills" },
  { year: "2026", text: "Focused on Machine Learning, DevOps and MLOps" },
  {
    year: "2026+",
    text: "Building production-oriented ML systems and preparing for industry opportunities",
  },
];

export const education = {
  school: "Malla Reddy Engineering College / Malla Reddy Deemed to be University",
  degree: "Computer Science / B.Tech",
};

export const exploring = [
  "MACHINE LEARNING",
  "MLOPS",
  "CLOUD",
  "KUBERNETES",
  "LLMs",
  "SYSTEM DESIGN",
  "DATA ENGINEERING",
  "GENERATIVE AI",
];
