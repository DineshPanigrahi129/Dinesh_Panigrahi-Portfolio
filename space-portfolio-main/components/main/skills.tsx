import Image from "next/image";
import { SkillText } from "@/components/sub/skill-text";

type Skill = { name: string; icon: string };

const skillGroups: { title: string; description: string; skills: Skill[] }[] = [
  {
    title: "Programming languages",
    description: "Languages used in coursework, coding practice and projects.",
    skills: [
      { name: "Python", icon: "python.png" },
      { name: "Java", icon: "java.png" },
      { name: "C", icon: "c.png" },
      { name: "JavaScript", icon: "js.png" },
    ],
  },
  {
    title: "Web & interactive development",
    description: "Web technologies and interactive 3D libraries used across my projects.",
    skills: [
      { name: "HTML5", icon: "html.png" },
      { name: "CSS3", icon: "css.png" },
      { name: "React", icon: "react.png" },
      { name: "Bootstrap", icon: "bootstrap.png" },
      { name: "Flask", icon: "flask.png" },
      { name: "Three.js", icon: "threejs.png" },
      { name: "React Three Fiber", icon: "r3f.png" },
    ],
  },
  {
    title: "Databases",
    description: "Relational data concepts and lightweight application storage.",
    skills: [
      { name: "SQLite", icon: "sqlite.png" },
      { name: "SQL", icon: "sql.png" },
    ],
  },
  {
    title: "Development tools",
    description: "Tools used to write, manage and share code.",
    skills: [
      { name: "Git", icon: "git.png" },
      { name: "GitHub", icon: "github.png" },
      { name: "VS Code", icon: "vscode.png" },
    ],
  },
];

const focusAreas = [
  "Software Development",
  "Web Application Development",
  "Artificial Intelligence",
  "AI-assisted Software Development",
  "Full-Stack Development",
  "Data Structures & Algorithms",
];

const fundamentals = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Database Fundamentals",
  "Software Engineering",
  "Problem Solving",
  "Algorithmic Thinking",
];

const softSkills = [
  "Logical Thinking",
  "Communication",
  "Team Collaboration",
  "Adaptability",
  "Project Development",
  "Presentation Skills",
];

export const Skills = () => (
  <section id="skills" className="relative mx-auto w-full max-w-7xl scroll-mt-24 overflow-hidden px-6 py-24 sm:px-10">
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
      <video className="h-full w-full object-cover" preload="none" playsInline loop muted autoPlay aria-hidden="true">
        <source src="/videos/skills-bg.webm" type="video/webm" />
      </video>
    </div>
    <SkillText />

    <div className="mt-12 grid gap-5 md:grid-cols-2">
      {skillGroups.map((group, index) => (
        <section key={group.title} className="skill-panel rounded-2xl border border-violet-300/15 bg-[#09051f]/80 p-6 backdrop-blur-md" style={{ animationDelay: `${index * 100}ms` }}>
          <div className="mb-2 flex items-center gap-3">
            <span className="h-7 w-1 rounded-full bg-gradient-to-b from-violet-400 to-cyan-300" />
            <h3 className="text-lg font-semibold text-white">{group.title}</h3>
          </div>
          <p className="mb-5 pl-4 text-xs leading-6 text-gray-500">{group.description}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {group.skills.map((skill) => (
              <div key={skill.name} className="skill-icon-card group flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-xl border border-violet-300/10 bg-[#100a2b]/75 px-3 py-4 text-center transition hover:-translate-y-1 hover:border-cyan-200/35 hover:bg-violet-400/[0.08]">
                <div className="flex h-12 w-12 items-center justify-center">
                  <Image src={`/skills/${skill.icon}`} width={48} height={48} alt={`${skill.name} icon`} className="h-12 w-12 object-contain drop-shadow-[0_0_12px_rgba(139,92,246,0.16)]" />
                </div>
                <span className="text-sm font-medium text-gray-200 transition group-hover:text-cyan-100">{skill.name}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>

    <section className="mt-5 rounded-2xl border border-violet-300/15 bg-[#09051f]/80 p-6 backdrop-blur-md">
      <h3 className="text-lg font-semibold text-white">Areas of interest</h3>
      <p className="mt-2 text-sm leading-6 text-gray-500">Fields I enjoy exploring and would like to grow in.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {focusAreas.map((item) => <span key={item} className="rounded-lg border border-cyan-300/15 bg-cyan-300/[0.05] px-3 py-2 text-sm text-gray-300">{item}</span>)}
      </div>
    </section>

    <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
      <section className="rounded-2xl border border-violet-300/15 bg-[#09051f]/80 p-6 backdrop-blur-md">
        <h3 className="text-lg font-semibold text-white">Computer science foundations</h3>
        <p className="mt-2 text-sm leading-6 text-gray-500">Core topics I continue to study and apply in coding practice.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {fundamentals.map((item) => <span key={item} className="rounded-lg border border-violet-300/15 bg-violet-400/[0.07] px-3 py-2 text-sm text-gray-300">{item}</span>)}
        </div>
      </section>
      <section className="rounded-2xl border border-violet-300/15 bg-[#09051f]/80 p-6 backdrop-blur-md">
        <h3 className="text-lg font-semibold text-white">Working style</h3>
        <p className="mt-2 text-sm leading-6 text-gray-500">People skills I bring to learning and project work.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {softSkills.map((item) => <span key={item} className="rounded-lg border border-cyan-300/15 bg-cyan-300/[0.05] px-3 py-2 text-sm text-gray-300">{item}</span>)}
        </div>
      </section>
    </div>
    <div className="mt-5 flex flex-col items-center gap-3 rounded-2xl border border-violet-300/15 bg-[#09051f]/65 p-5 text-center sm:flex-row sm:justify-center sm:gap-6">
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">Languages</span>
      <div className="flex flex-wrap justify-center gap-2">
        {["English", "Telugu", "Hindi"].map((language) => <span key={language} className="rounded-full border border-violet-300/20 bg-violet-400/[0.07] px-4 py-2 text-sm text-gray-200">{language}</span>)}
      </div>
    </div>
  </section>
);
