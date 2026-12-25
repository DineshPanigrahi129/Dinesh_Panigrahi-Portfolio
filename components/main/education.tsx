import { FaGraduationCap } from "react-icons/fa";
import { ScrollReveal } from "@/components/sub/scroll-reveal";

const education = [
  { level: "B.Tech · Currently pursuing", qualification: "Computer Science and Engineering", institution: "Nadimpalli Satyanarayana Raju Institute of Technology (NSRIT)", detail: "Sontyam, Visakhapatnam · Affiliated to JNTU-GV", result: "Undergraduate" },
  { level: "Intermediate / Class XII", qualification: "Board of Intermediate Education, Andhra Pradesh", institution: "Sri Chaitanya Junior College", detail: "Completed in 2025", result: "89.6%" },
  { level: "Class X", qualification: "Secondary School Certificate (SSC)", institution: "Sri Gurukula Vidyalayam", detail: "Completed in 2023", result: "96.1%" },
];

export const Education = () => (
  <section id="education" className="mx-auto w-full max-w-7xl scroll-mt-24 px-6 py-20 sm:px-10">
    <ScrollReveal className="mb-10 text-center">
      <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-red-300">ACADEMIC JOURNEY</p>
      <h2 className="section-heading text-3xl font-bold text-white sm:text-5xl">Education <span className="gradient-text">& Learning</span></h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400">The academic milestones that have shaped my foundation in computer science and problem-solving.</p>
    </ScrollReveal>

    <div className="grid gap-5 lg:grid-cols-3">
      {education.map((item, index) => (
        <ScrollReveal key={item.level} delay={index * 90} className="h-full">
          <article className="skill-panel relative h-full overflow-hidden rounded-2xl border bg-[#10090b]/85 p-6 backdrop-blur-md">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="rounded-full border border-red-300/20 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-100">{item.level}</span>
              <FaGraduationCap aria-hidden="true" className="h-6 w-6 shrink-0 text-red-300" />
            </div>
            <p className="text-xs font-semibold tracking-[0.2em] text-red-300">0{index + 1} / EDUCATION</p>
            <h3 className="mt-3 text-xl font-semibold leading-7 text-white">{item.qualification}</h3>
            <p className="mt-4 font-medium leading-6 text-gray-200">{item.institution}</p>
            <p className="mt-2 text-sm leading-6 text-gray-500">{item.detail}</p>
            <div className="mt-6 border-t border-red-300/10 pt-5">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500">{index === 0 ? "Current status" : "Result"}</p>
              <p className="mt-1 text-2xl font-bold text-white">{item.result}</p>
            </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  </section>
);
