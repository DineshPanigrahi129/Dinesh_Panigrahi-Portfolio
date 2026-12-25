import type { IconType } from "react-icons";

type ProjectCardProps = {
  title: string;
  description: string;
  category: string;
  status: string;
  stack: string[];
  icon: IconType;
  accent: "violet" | "cyan" | "pink";
};

const accentClasses = {
  violet: "from-violet-500/25 to-indigo-500/5 text-violet-200",
  cyan: "from-cyan-400/20 to-blue-500/5 text-cyan-200",
  pink: "from-fuchsia-500/20 to-violet-500/5 text-fuchsia-200",
};

export const ProjectCard = ({ title, description, category, status, stack, icon: Icon, accent }: ProjectCardProps) => (
  <article className="project-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-violet-300/20 bg-[#09051f]/85 p-5 backdrop-blur-md">
    <div className={`relative mb-5 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${accentClasses[accent]}`}>
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:26px_26px]" />
      <div className="absolute h-32 w-32 rounded-full border border-current/20 transition duration-700 group-hover:scale-125" />
      <Icon aria-hidden="true" className="relative z-10 h-14 w-14 drop-shadow-[0_0_18px_rgba(167,139,250,0.5)] transition duration-500 group-hover:scale-110" />
      <span className="absolute right-3 top-3 text-[9px] font-semibold tracking-[0.2em] opacity-70">PROJECT FILE</span>
    </div>
    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-200">{category}</p>
    <h3 className="mt-2 text-lg font-bold leading-6 text-white">{title}</h3>
    <p className="mt-3 flex-1 text-sm leading-6 text-gray-400">{description}</p>
    <div className="mt-4 flex flex-wrap gap-2">
      {stack.map((item) => <span key={item} className="rounded-md border border-violet-300/15 bg-violet-300/[0.06] px-2 py-1 text-[10px] leading-4 text-gray-300">{item}</span>)}
    </div>
    <div className="mt-5 border-t border-violet-300/10 pt-4">
      <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />{status}
      </span>
    </div>
  </article>
);
