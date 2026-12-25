import { SparklesIcon } from "@heroicons/react/24/solid";

export const SkillText = () => (
  <div className="flex w-full flex-col items-center justify-center text-center">
    <div className="welcome-box mb-5 border border-[#7042f88b] px-4 py-2">
      <SparklesIcon className="mr-2 h-5 w-5 text-[#b49bff]" />
      <span className="welcome-text text-xs tracking-[0.2em]">MY CURRENT LOADOUT</span>
    </div>
    <h2 className="section-heading text-3xl font-bold text-white sm:text-4xl">Skills & Technologies</h2>
    <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">Technologies and concepts I use while learning, experimenting and building projects.</p>
  </div>
);
