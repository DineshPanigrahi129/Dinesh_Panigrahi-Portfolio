import { FaBrain, FaFileAlt, FaShieldAlt, FaWallet } from "react-icons/fa";
import { ProjectCard } from "@/components/sub/project-card";

const projects = [
  {
    title: "AI Hand Motion Playground",
    category: "AI · Interactive 3D",
    status: "Project exploration",
    description: "A computer-vision-based 3D playground exploring real-time hand gestures as input for virtual objects. The interaction set includes Point, Pinch, Open Palm, Fist, Victory and Swipe, with a Rasengan-inspired visual effect concept.",
    stack: ["React", "Three.js", "React Three Fiber", "Hand gesture recognition"],
    icon: FaBrain,
    accent: "violet" as const,
  },
  {
    title: "Smart Expense Tracker",
    category: "Python · Web application",
    status: "Personal / academic project",
    description: "A Flask-based expense management application designed to record, organise and review personal spending. The project scope includes expense CRUD, categorisation, date-based filtering and visual summaries.",
    stack: ["Python", "Flask", "SQLite", "HTML/CSS/JavaScript", "Bootstrap"],
    icon: FaWallet,
    accent: "cyan" as const,
  },
  {
    title: "AI Resume Builder",
    category: "AI · Productivity",
    status: "In development",
    description: "An AI-assisted resume creation platform in development. Its intended direction is to help users create structured, ATS-friendly resumes using templates and automated suggestions.",
    stack: ["Python", "Flask", "SQL / SQLite", "HTML/CSS/JavaScript"],
    icon: FaFileAlt,
    accent: "pink" as const,
  },
  {
    title: "Cyber Shield",
    category: "Web · Cyber safety",
    status: "Planned concept",
    description: "A proposed public-friendly cybercrime reporting platform focused on accessibility. The planned scope includes reporting, complaint tracking, evidence uploads, URL checks and phishing awareness; these are not presented as completed features.",
    stack: ["React", "Spring Boot (planned)", "MySQL (planned)", "REST APIs (planned)"],
    icon: FaShieldAlt,
    accent: "cyan" as const,
  },
];

export const Projects = () => (
  <section id="projects" className="mx-auto w-full max-w-7xl scroll-mt-24 px-6 py-24 sm:px-10">
    <div className="mb-12 text-center">
      <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-cyan-200">SELECTED BUILDS</p>
      <h2 className="section-heading text-3xl font-bold text-white sm:text-5xl">My Projects</h2>
      <p className="mx-auto mt-4 max-w-2xl text-gray-400">A mix of hands-on applications, interactive experiments and ideas currently taking shape.</p>
    </div>
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
    </div>
  </section>
);
