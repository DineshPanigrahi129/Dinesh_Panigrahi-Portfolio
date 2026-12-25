import Image from "next/image";
import { SkillText } from "@/components/sub/skill-text";
import { ScrollReveal } from "@/components/sub/scroll-reveal";
import { assetPath } from "@/lib/asset-path";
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

const tagClass = "rounded-lg border border-red-300/15 bg-red-400/[0.055] px-3 py-2 text-sm text-gray-300 transition hover:border-red-300/35 hover:bg-red-400/[0.09]";

export const Skills = () => (
  <section id="skills" className="relative mx-auto w-full max-w-7xl scroll-mt-24 overflow-hidden px-6 py-24 sm:px-10">
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]">
      <video className="red-tinted-video h-full w-full object-cover" preload="none" playsInline loop muted autoPlay aria-hidden="true">
        
        <source
  src={assetPath("/videos/skills-bg.webm")}
  type="video/webm"
/>
      </video>
    </div>
    <ScrollReveal>
      <SkillText />
    </ScrollReveal>

    <div className="mt-12 grid gap-5 md:grid-cols-2">
      {skillGroups.map((group, index) => (
        <ScrollReveal key={group.title} delay={index * 90} className="h-full">
          <section className="skill-panel h-full rounded-2xl border bg-[#10090b]/90 p-5 backdrop-blur-md sm:p-6">
            <div className="mb-2 flex items-center gap-3">
              <span className="h-7 w-1 rounded-full bg-gradient-to-b from-red-400 to-red-900" />
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
            </div>
            <p className="mb-5 pl-4 text-xs leading-6 text-gray-500">{group.description}</p>
            <div className="grid grid-cols-2 gap-2.5 min-[470px]:grid-cols-3 lg:grid-cols-4">
              {group.skills.map((skill) => (
                <div key={skill.name} className="skill-icon-card group flex flex-col items-center justify-center gap-2 rounded-xl px-2 py-3 text-center">
                  <div className="flex h-10 w-10 items-center justify-center">
                    <Image
  src={assetPath(`/skills/${skill.icon}`)}
  width={40}
  height={40}
  alt={`${skill.name} icon`}
  className="h-9 w-9 object-contain transition duration-300 group-hover:scale-110"
/>
                  </div>
                  <span className="text-xs font-semibold tracking-wide text-gray-200 transition group-hover:text-red-100">{skill.name}</span>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>
      ))}
    </div>

    <ScrollReveal className="mt-5">
      <section className="skill-panel rounded-2xl border bg-[#10090b]/90 p-6 backdrop-blur-md">
        <h3 className="text-lg font-semibold text-white">Areas of interest</h3>
        <p className="mt-2 text-sm leading-6 text-gray-500">Fields I enjoy exploring and would like to grow in.</p>
        <div className="mt-5 flex flex-wrap gap-2">{focusAreas.map((item) => <span key={item} className={tagClass}>{item}</span>)}</div>
      </section>
    </ScrollReveal>

    <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
      <ScrollReveal>
        <section className="skill-panel h-full rounded-2xl border bg-[#10090b]/90 p-6 backdrop-blur-md">
          <h3 className="text-lg font-semibold text-white">Computer science foundations</h3>
          <p className="mt-2 text-sm leading-6 text-gray-500">Core topics I continue to study and apply in coding practice.</p>
          <div className="mt-5 flex flex-wrap gap-2">{fundamentals.map((item) => <span key={item} className={tagClass}>{item}</span>)}</div>
        </section>
      </ScrollReveal>
      <ScrollReveal delay={100}>
        <section className="skill-panel h-full rounded-2xl border bg-[#10090b]/90 p-6 backdrop-blur-md">
          <h3 className="text-lg font-semibold text-white">Working style</h3>
          <p className="mt-2 text-sm leading-6 text-gray-500">People skills I bring to learning and project work.</p>
          <div className="mt-5 flex flex-wrap gap-2">{softSkills.map((item) => <span key={item} className={tagClass}>{item}</span>)}</div>
        </section>
      </ScrollReveal>
    </div>

    <ScrollReveal className="mt-5">
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-red-300/15 bg-[#10090b]/85 p-5 text-center sm:flex-row sm:justify-center sm:gap-6">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">Languages</span>
        <div className="flex flex-wrap justify-center gap-2">
          {["English", "Telugu", "Hindi"].map((language) => <span key={language} className="rounded-full border border-red-300/20 bg-red-400/[0.06] px-4 py-2 text-sm text-gray-200">{language}</span>)}
        </div>
      </div>
    </ScrollReveal>
  </section>
);
