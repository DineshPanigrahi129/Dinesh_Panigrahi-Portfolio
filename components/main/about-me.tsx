import { FaBrain, FaCode, FaGraduationCap, FaLightbulb } from "react-icons/fa";
import { ScrollReveal } from "@/components/sub/scroll-reveal";

const highlights = [
  { icon: FaGraduationCap, title: "Computer Science", description: "B.Tech Computer Science and Engineering student at NSRIT, affiliated to JNTU-GV." },
  { icon: FaCode, title: "Learning by building", description: "I turn programming concepts into practical web applications and experiments." },
  { icon: FaBrain, title: "AI and emerging tech", description: "Curious about AI-assisted tools, automation, computer vision and interactive experiences." },
  { icon: FaLightbulb, title: "Problem-solving mindset", description: "Strengthening DSA, logical thinking and software engineering through regular practice." },
];

export const AboutMe = () => (
  <section id="about-me" className="mx-auto w-full max-w-7xl scroll-mt-24 px-6 py-24 sm:px-10">
    <ScrollReveal className="mb-12 grid items-end gap-8 lg:grid-cols-[1.1fr_.9fr]">
      <div>
        <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-red-300">THE PERSON BEHIND THE CODE</p>
        <h2 className="section-heading text-3xl font-bold text-white sm:text-5xl">About <span className="gradient-text">Me</span></h2>
        <p className="mt-6 max-w-3xl text-base leading-8 text-gray-300">
          I&apos;m Dinesh Panigrahi, a Computer Science and Engineering undergraduate at
          Nadimpalli Satyanarayana Raju Institute of Technology (NSRIT), Visakhapatnam.
          I enjoy building practical software, exploring web technologies and learning
          how AI can make everyday tools more useful. My current focus is strengthening
          programming fundamentals, data structures and algorithms, and full-stack
          development through hands-on projects and coding practice.
        </p>
      </div>
      <div className="rounded-2xl border border-red-300/20 bg-[#10090b]/85 p-6 backdrop-blur-md">
        <p className="text-xs font-semibold tracking-[0.25em] text-red-300">WHAT I&apos;M WORKING TOWARDS</p>
        <p className="mt-3 text-lg font-semibold leading-8 text-white">Becoming a dependable software engineer who builds useful, thoughtful products.</p>
        <p className="mt-3 text-sm leading-7 text-gray-400">
          I&apos;m looking for opportunities to learn from real development work, collaborate
          with others and contribute to meaningful software projects.
        </p>
      </div>
    </ScrollReveal>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {highlights.map(({ icon: Icon, title, description }, index) => (
        <ScrollReveal key={title} delay={index * 80} className="h-full">
          <article className="skill-panel h-full rounded-2xl border bg-[#10090b]/85 p-5 backdrop-blur-md">
            <Icon aria-hidden="true" className="mb-5 h-7 w-7 text-red-300" />
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-gray-400">{description}</p>
          </article>
        </ScrollReveal>
      ))}
    </div>
  </section>
);
