// ============================================================================
//  ALL OF YOUR PORTFOLIO CONTENT LIVES IN THIS FILE.
//  Edit the text here and the website updates automatically.
// ============================================================================

import {
  backend,
  creator,
  educationIcon,
  figma,
  firebase,
  flutter,
  git,
  github,
  infernestIcon,
  java,
  javascript,
  leadershipIcon,
  linkedin,
  mail,
  mobile,
  mongodb,
  mysql,
  nodejs,
  postgresql,
  project1,
  project2,
  project3,
  project4,
  project5,
  python,
  reactjs,
  springboot,
  typescript,
  web,
} from "../assets";

// ---------------------------------------------------------------- Personal
export const PROFILE = {
  name: "Asfak Ahamed",
  shortName: "Asfak",
  email: "asfaqmya@gmail.com",
  github: "https://github.com/asfak-Ahamed03",
  linkedin: "https://www.linkedin.com/in/asfak-ahamed03/",
} as const;

// ------------------------------------------------------------------ Navbar
// link: null  =>  scrolls to the section with that id
export type NavLink = { id: string; title: string; link: string | null };

export const NAV_LINKS: NavLink[] = [
  { id: "about", title: "About", link: null },
  { id: "experience", title: "Experience", link: null },
  { id: "projects", title: "Projects", link: null },
  { id: "contact", title: "Contact", link: null },
  { id: "github", title: "GitHub", link: PROFILE.github },
];

// ------------------------------------------------------------------- About
export const ABOUT_PARAGRAPHS: string[] = [
  "I'm a Software Engineering undergraduate at the University of Westminster (awarded by the Informatics Institute of Technology), passionate about designing, developing and delivering innovative software solutions. I work across the stack with Java, JavaScript, TypeScript and Python, using frameworks such as React, Spring Boot and Flutter, and I use Figma to shape intuitive, user-friendly interfaces.",
  "I have a solid understanding of software architecture, database management, API integration and modern development practices, and I enjoy building scalable, maintainable and user-centric applications. I'm a quick learner who likes solving real-world problems through technology, and I work closely with others: as a project group leader at university and as a Software Engineering Intern at Infernest.",
  "I'm always eager to learn new technologies, take on new challenges and create meaningful digital experiences.",
];

export const SERVICES = [
  { title: "Full-Stack Web Developer", icon: web },
  { title: "Flutter Mobile Developer", icon: mobile },
  { title: "Backend & API Developer", icon: backend },
  { title: "UI/UX Designer", icon: creator },
] as const;

// ---------------------------------------------- Timelines (exp. + education)
export type TimelineEntry = {
  title: string;
  organization: string;
  icon: string;
  iconBg: string;
  date: string;
  points: readonly string[];
};

export const EXPERIENCES: TimelineEntry[] = [
  {
    title: "Software Engineering Intern",
    organization: "Infernest, Sri Lanka",
    icon: infernestIcon,
    iconBg: "#915eff",
    date: "May 2026 - Present",
    points: [
      "Contributed to the development of a Hospital Management System (HMS), gaining hands-on experience in full-stack web application development.",
      "Worked across frontend and backend components, implementing application features and integrating system functionalities.",
      "Gained practical experience with RESTful API integration, database interactions and client-server architecture.",
      "Worked with Git, Bitbucket and version control workflows, with exposure to CI/CD pipelines, build automation and deployment practices.",
      "Collaborated in a development team following Agile methodologies, applying debugging and problem-solving skills across the development lifecycle.",
    ],
  },
  {
    title: "SDGP Group Leader (Level 05)",
    organization: "Informatics Institute of Technology (IIT)",
    icon: leadershipIcon,
    iconBg: "#383E56",
    date: "2025",
    points: [
      "Led a second-year Software Development Group Project (SDGP), coordinating a team in the design and development of a mobile application.",
      "Coordinated project activities, task distribution and team collaboration throughout the software development lifecycle.",
      "Contributed to technical discussions, project planning and development while keeping communication and teamwork effective.",
    ],
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    title: "BEng (Hons) in Software Engineering",
    organization:
      "University of Westminster, UK (awarded by Informatics Institute of Technology, IIT)",
    icon: educationIcon,
    iconBg: "#915eff",
    date: "2025 - Present",
    points: ["Current average: 78.68%"],
  },
  {
    title: "Diploma in Information Technology",
    organization: "IDM Achievers International Campus, Colombo",
    icon: educationIcon,
    iconBg: "#383E56",
    date: "Feb - Jul 2024",
    points: ["Grade awarded: Distinction"],
  },
  {
    title: "G.C.E. Advanced Level (Bio Science)",
    organization: "Zahira College, Kalmunai",
    icon: educationIcon,
    iconBg: "#915eff",
    date: "2020 - 2022",
    points: ["Results: 2C, 1S", "Cricket Team Captain (2022)"],
  },
  {
    title: "G.C.E. Ordinary Level",
    organization: "Al Misbah Maha Vidyalaya, Kalmunai",
    icon: educationIcon,
    iconBg: "#383E56",
    date: "2018 - 2019",
    points: ["Results: 9A", "Scout Representative (2019)"],
  },
];

// ------------------------------------------------------------------ Skills
// TECHNOLOGIES = the 3D balls. Keep it at 14 or fewer: every ball is its own
// WebGL canvas and browsers only allow ~16 at once.
export const TECHNOLOGIES = [
  { name: "Java", icon: java },
  { name: "Python", icon: python },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React", icon: reactjs },
  { name: "Node.js", icon: nodejs },
  { name: "Spring Boot", icon: springboot },
  { name: "Flutter", icon: flutter },
  { name: "MySQL", icon: mysql },
  { name: "PostgreSQL", icon: postgresql },
  { name: "MongoDB", icon: mongodb },
  { name: "Firebase", icon: firebase },
  { name: "Git", icon: git },
  { name: "Figma", icon: figma },
] as const;

// SKILL_GROUPS = the full list from your CV (cards under the balls).
export const SKILL_GROUPS: { title: string; items: string[] }[] = [
  { title: "Programming Languages", items: ["Java", "Python", "JavaScript", "TypeScript"] },
  { title: "Frameworks & Libraries", items: ["Spring Boot", "Flutter", "React", "JavaFX"] },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Firestore", "Supabase", "XML"],
  },
  { title: "Development Tools", items: ["Git", "GitHub", "Bitbucket", "VS Code", "Figma"] },
  { title: "Other Technologies", items: ["REST APIs", "CI/CD Fundamentals", "Agile Methodologies"] },
  { title: "Languages", items: ["English", "Tamil", "Sinhala"] },
  {
    title: "Soft Skills",
    items: [
      "Teamwork",
      "Leadership",
      "Problem Solving",
      "Creativity",
      "Communication",
      "Adaptability",
      "Public Speaking",
    ],
  },
];

// ---------------------------------------------------------------- Projects
// source_code_link: currently your GitHub profile. Replace with each repo URL
//                   ("" hides the icon).
// live_site_link:   add a deployed URL to show the "live site" icon.
export type Project = {
  name: string;
  date: string;
  description: string;
  tags: string[];
  image: string;
  source_code_link: string;
  live_site_link: string;
};

export const PROJECTS: Project[] = [
  {
    name: "DriveAid 360",
    date: "2025 - Present",
    description:
      "Smart vehicle breakdown and emergency assistance system. A mobile app prototype that pairs a Flutter frontend with Firebase cloud services, featuring real-time location services, API integration, cloud database management and AI-based features.",
    tags: ["flutter", "dart", "firebase", "stripe", "reactjs"],
    image: project1,
    source_code_link: PROFILE.github,
    live_site_link: "",
  },
  {
    name: "Customer Support Ticket Management System",
    date: "Apr - Jun 2025",
    description:
      "A full-stack ticket management system for support teams to create, assign, track and resolve tickets, with server-side pagination, search, filtering and sorting, SLA-based due dates, status workflow validation and a statistics dashboard.",
    tags: ["react", "nodejs", "expressjs", "mysql", "vite"],
    image: project2,
    source_code_link: "https://github.com/Asfak-Ahamed03/customer-support-ticket-management-system",
    live_site_link: "",
  },
  {
    name: "Postal Management System",
    date: "June 2025",
    description:
      "A postal management application built with object-oriented programming principles, covering database design, JDBC connectivity and CRUD operations on a MySQL database.",
    tags: ["java", "jdbc", "mysql", "sql"],
    image: project3,
    source_code_link: "https://github.com/Asfak-Ahamed03/postal-system-java",
    live_site_link: "",
  },
  {
    name: "NextGenAd - Charity Support Website",
    date: "Jan - Mar 2025",
    description:
      "A charity support website that gave me practical, hands-on experience in full-stack web development and dynamic web page creation.",
    tags: ["java", "javascript", "html", "css"],
    image: project4,
    source_code_link: PROFILE.github,
    live_site_link: "",
  },
  {
    name: "Traffic Data Analyzer",
    date: "Oct - Nov 2024",
    description:
      "A Python tool that processes traffic datasets to extract insights, strengthening my skills in data cleaning, graphical data visualisation and automated summary generation.",
    tags: ["python", "tkinter", "pandas", "file-handling"],
    image: project5,
    source_code_link: PROFILE.github,
    live_site_link: "",
  },
];

// ---------------------------------------------------------- Certifications
export type Certification = {
  title: string;
  grade?: string;
  issuer: string;
  year: string;
  description: string;
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Java Programming",
    grade: "Distinction Pass",
    issuer: "Professional Development Unit (PDU), IIT",
    year: "2025",
    description:
      "Strong understanding of Java programming fundamentals, object-oriented programming (OOP) and logical problem-solving.",
  },
  {
    title: "ICT & Computing",
    grade: "Distinction Pass",
    issuer: "IDM Achievers",
    year: "2024",
    description:
      "A strong foundation in information technology, computer systems and computing principles.",
  },
  {
    title: "Python Programming",
    issuer: "Professional Development Unit (PDU), IIT",
    year: "2024",
    description:
      "Completed the Python Programming course at the Professional Development Unit of IIT.",
  },
];

// ------------------------------------------------------------------ Footer
export const SOCIALS = [
  { name: "GitHub", icon: github, link: PROFILE.github },
  { name: "LinkedIn", icon: linkedin, link: PROFILE.linkedin },
  { name: "Email", icon: mail, link: `mailto:${PROFILE.email}` },
] as const;
