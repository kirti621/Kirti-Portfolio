// Contains constant data for using in website
// ! Don't remove anything from here if not sure

import {
  bulb,
  backend,
  creator,
  web,
  javascript,
  java,
  html,
  css,
  reactjs,
  nodejs,
  mongodb,
  git,
  expressjs,
  ejs,
  python,
  flask,
  sql,
  tensorflow,
  scikitLearn,
  pandas,
  numpy,
  opencv,
  project1,
  project2,
  project3,
  project4,
  project5,
  project6,
  user1,
  user2,
  user3,
  linkedin,
  twitter,
  github,
} from "../assets";

// Navbar Links
export const NAV_LINKS = [
  {
    id: "about",
    title: "About",
    link: null,
  },
  {
    id: "work",
    title: "Work",
    link: null,
  },
  {
    id: "leetcode",
    title: "LeetCode",
    link: null,
  },
  {
    id: "contact",
    title: "Contact",
    link: null,
  },
  {
    id: "source-code",
    title: "Source Code",
    link: "https://github.com/kirti621",
  },
] as const;

// Services
export const SERVICES = [
  {
    title: "Full-Stack Web Developer",
    icon: web,
  },
  {
    title: "Backend & API Developer",
    icon: backend,
  },
  {
    title: "AI & Machine Learning Developer",
    icon: creator,
  },
  {
    title: "Java & DSA Problem Solver",
    icon: bulb,
  },
] as const;

// Technologies
export const TECHNOLOGIES = [
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "Express JS",
    icon: expressjs,
  },
  {
    name: "EJS",
    icon: ejs,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "Flask",
    icon: flask,
  },
  {
    name: "SQL",
    icon: sql,
  },
  {
    name: "TensorFlow",
    icon: tensorflow,
  },
  {
    name: "Scikit-learn",
    icon: scikitLearn,
  },
  {
    name: "Pandas",
    icon: pandas,
  },
  {
    name: "NumPy",
    icon: numpy,
  },
  {
    name: "OpenCV",
    icon: opencv,
  },
] as const;

// Experiences
export const EXPERIENCES = [
  {
    title: "Machine Learning Intern",
    company_name: "Cognifyz Technologies",
    icon: creator,
    iconBg: "#383E56",
    date: "Sep 2025 - Oct 2025",
    points: [
      "Built, trained, and evaluated predictive machine learning models in Python using structured datasets to uncover actionable business patterns.",
      "Cleaned raw data, engineered features, and validated model accuracy across multiple test cases to ensure reliable outputs.",
      "Collaborated with remote team members to review code, debug pipeline bottlenecks, and deliver project milestones on schedule.",
    ],
  },
  {
    title: "Campus Ambassador",
    company_name: "Entrepreneurship Development Cell (eDC), IIT Delhi",
    icon: bulb,
    iconBg: "#E6DEDD",
    date: "Dec 2025 - Jan 2026",
    points: [
      "Coordinated outreach across student communities for national technical competitions and workshops, driving campus-wide participation.",
      "Represented eDC IIT Delhi on campus, bridging communication between organizing teams and student participants.",
    ],
  },
] as const;

// Testimonials
export const TESTIMONIALS = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: user1,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: user2,
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: user3,
  },
] as const;

// Projects
export const PROJECTS = [
  {
    name: "Wonderlust (Airbnb Small Version)",
    description:
      "A full-stack Airbnb-style travel listing web application featuring user authentication, image uploads via Cloudinary, interactive Mapbox maps, and MongoDB storage.",
    tags: [
      {
        name: "nodejs",
        color: "blue-text-gradient",
      },
      {
        name: "express",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
      {
        name: "ejs",
        color: "orange-text-gradient",
      },
    ],
    image: project1,
    source_code_link: "https://github.com/kirti621/Airbnb-Small-Version",
    live_site_link: "https://wandernest-9nwy.onrender.com",
  },
  {
    name: "Responsive Coffee Website",
    description:
      "A modern, fully responsive coffee shop web application featuring clean UI/UX, interactive navigation, and smooth visual elements.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: project2,
    source_code_link: "https://github.com/kirti621/Responsive-coffee-website",
    live_site_link: "https://github.com/kirti621/Responsive-coffee-website",
  },
  {
    name: "LeafScan AI / E-Commerce (Kishan AI Saathi)",
    description:
      "An AI-powered agricultural platform combining plant leaf scanning and smart crop recommendations with an e-commerce interface to support farmers.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "flask",
        color: "green-text-gradient",
      },
      {
        name: "ai/ml",
        color: "pink-text-gradient",
      },
      {
        name: "web",
        color: "orange-text-gradient",
      },
    ],
    image: project3,
    source_code_link: "https://github.com/kirti621/leafscan-ecommerce",
    live_site_link: "https://github.com/kirti621/leafscan-ecommerce",
  },
  {
    name: "Pneumonia Prediction Platform",
    description:
      "A machine learning-based medical prediction platform that analyzes patient data to assist with early pneumonia detection and health insights.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "machine-learning",
        color: "green-text-gradient",
      },
      {
        name: "flask",
        color: "pink-text-gradient",
      },
      {
        name: "pandas",
        color: "orange-text-gradient",
      },
    ],
    image: project4,
    source_code_link: "https://github.com/kirti621/Medicine-Recommendation-System",
    live_site_link: "https://github.com/kirti621/Medicine-Recommendation-System",
  },
] as const;

export const SOCIALS = [
  {
    name: "LinkedIn",
    icon: linkedin,
    link: "https://www.linkedin.com/in/kirti-kushwaha-a862772a3/",
  },
  {
    name: "Twitter",
    icon: twitter,
    link: "https://x.com/kirticzn7",
  },
  {
    name: "GitHub",
    icon: github,
    link: "https://github.com/kirti621",
  },
] as const;
