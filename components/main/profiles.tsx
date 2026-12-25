import { FaCode, FaGithub, FaLinkedinIn, FaLaptopCode, FaTrophy } from "react-icons/fa";
import { ScrollReveal } from "@/components/sub/scroll-reveal";

const profiles = [
  { name: "GitHub", label: "Projects and repositories", href: "https://github.com/DineshPanigrahi129", icon: FaGithub },
  { name: "LinkedIn", label: "Professional network", href: "https://www.linkedin.com/in/dinesh-panigrahi-378b2a3a2/", icon: FaLinkedinIn },
  { name: "LeetCode", label: "Data structures and algorithms", href: "https://leetcode.com/u/Dinesh_Panigrahi/", icon: FaCode },
  { name: "HackerRank", label: "Programming practice", href: "https://www.hackerrank.com/profile/25nu1a05e6", icon: FaLaptopCode },
  { name: "CodeChef", label: "Competitive programming", href: "https://www.codechef.com/users/shisuiuchiha12", icon: FaTrophy },
];

export const Profiles = () => (
  <section id="profiles" className="mx-auto w-full max-w-7xl scroll-mt-32 px-6 pt-20 pb-10 sm:px-10">
    <ScrollReveal className="mb-10 text-center">
      <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-red-300">FIND ME ONLINE</p>
      <h2 className="section-heading text-3xl font-bold text-white sm:text-5xl">Coding <span className="gradient-text">& Profiles</span></h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400">Places where I share professional updates, explore projects and practise problem-solving.</p>
    </ScrollReveal>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {profiles.map(({ name, label, href, icon: Icon }, index) => (
        <ScrollReveal key={name} delay={index * 65} className="h-full">
          <a href={href} target="_blank" rel="noreferrer" className="skill-panel group flex min-h-[145px] h-full flex-col justify-between rounded-2xl border bg-[#10090b]/85 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <Icon aria-hidden="true" className="h-7 w-7 text-red-300 transition group-hover:scale-110" />
              <span aria-hidden="true" className="text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-200">↗</span>
            </div>
            <div>
              <h3 className="font-semibold text-white">{name}</h3>
              <p className="mt-1 text-xs leading-5 text-gray-500">{label}</p>
            </div>
          </a>
        </ScrollReveal>
      ))}
    </div>
  </section>
);
