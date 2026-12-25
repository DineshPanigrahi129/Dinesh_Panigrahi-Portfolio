import {
  ProjectCard,
  type ProjectCardProps,
} from "@/components/sub/project-card";
import { ScrollReveal } from "@/components/sub/scroll-reveal";

const projects: ProjectCardProps[] = [
  {
    title: "AI Hand Motion Playground",
    category: "AI · Interactive 3D",
    status: "Project exploration",
    description:
      "A computer-vision-based 3D playground exploring real-time hand gestures as input for virtual objects. The interaction set includes Point, Pinch, Open Palm, Fist, Victory and Swipe, with a Rasengan-inspired visual effect concept.",
    stack: [
      "React",
      "Three.js",
      "React Three Fiber",
      "Hand gesture recognition",
    ],
    icon: "brain",
    accent: "red",
  },
  {
    title: "Smart Expense Tracker",
    category: "Python · Web application",
    status: "Personal / academic project",
    description:
      "A Flask-based expense management application designed to record, organise and review personal spending. The project scope includes expense CRUD, categorisation, date-based filtering and visual summaries.",
    stack: [
      "Python",
      "Flask",
      "SQLite",
      "HTML/CSS/JavaScript",
      "Bootstrap",
    ],
    icon: "wallet",
    accent: "ember",
    repoUrl:
      "https://github.com/DineshPanigrahi129/Dinesh_Panigrahi",
  },
  {
    title: "AI Resume Builder",
    category: "AI · Productivity",
    status: "In development",
    description:
      "An AI-assisted resume creation platform in development. Its intended direction is to help users create structured, ATS-friendly resumes using templates and automated suggestions.",
    stack: [
      "Python",
      "Flask",
      "SQL / SQLite",
      "HTML/CSS/JavaScript",
    ],
    icon: "file",
    accent: "dark",
  },
  {
    title: "Cyber Shield",
    category: "Web · Cyber safety",
    status: "Planned concept",
    description:
      "A proposed public-friendly cybercrime reporting platform focused on accessibility. The planned scope includes reporting, complaint tracking, evidence uploads, URL checks and phishing awareness; these are not presented as completed features.",
    stack: [
      "React",
      "Spring Boot (planned)",
      "MySQL (planned)",
      "REST APIs (planned)",
    ],
    icon: "shield",
    accent: "red",
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-7xl scroll-mt-32 px-6 py-24 sm:px-10"
    >
      <ScrollReveal className="mb-12 text-center">
        <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-red-300">
          SELECTED BUILDS
        </p>

        <h2 className="section-heading text-3xl font-bold text-white sm:text-5xl">
          My Projects
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-400">
          Select a project to explore its details, technologies and available source code.
        </p>
      </ScrollReveal>

      <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-4">
        {projects.map((project, index) => (
          <ScrollReveal
            key={project.title}
            delay={index * 90}
            className="w-full self-start"
          >
            <ProjectCard {...project} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}