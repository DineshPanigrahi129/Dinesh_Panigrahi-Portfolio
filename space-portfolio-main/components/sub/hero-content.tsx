import { SparklesIcon } from "@heroicons/react/24/solid";
import { FaCode, FaGamepad, FaLaptopCode } from "react-icons/fa";

export const HeroContent = () => {
  return (
    <section className="hero-content relative z-10 mx-auto flex min-h-[760px] w-full max-w-7xl flex-col items-center justify-center gap-12 px-6 pb-24 pt-32 md:flex-row md:px-12 lg:px-20">
      <div className="flex w-full flex-col justify-center gap-6 text-center md:w-3/5 md:text-left">
        <div className="hero-enter-top welcome-box mx-auto w-fit border border-[#7042f88b] px-4 py-2 md:mx-0">
          <SparklesIcon className="mr-2 h-5 w-5 text-[#b49bff]" />
          <span className="welcome-text text-xs tracking-[0.18em]">
            B.TECH CSE  ·  SOFTWARE DEVELOPMENT
          </span>
        </div>

        <div className="hero-enter-left flex flex-col gap-3 text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
          <span className="text-sm font-medium uppercase tracking-[0.35em] text-gray-400">
            Hey, I&apos;m
          </span>
          <span>
            Dinesh <span className="gradient-text">Panigrahi.</span>
          </span>
          <span className="text-2xl font-semibold text-gray-200 sm:text-3xl">
            B.Tech CSE Student
          </span>
        </div>

        <p className="hero-enter-left hero-enter-delay-2 mx-auto max-w-2xl text-base leading-8 text-gray-300 md:mx-0 md:text-lg">
          I&apos;m a Computer Science and Engineering student at NSRIT, exploring
          software development, web applications and AI-assisted tools. I enjoy
          solving problems, experimenting with ideas and learning by building.
        </p>

        <div className="hero-enter-left hero-enter-delay-3 flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <a href="#projects" className="button-primary rounded-lg px-6 py-3 font-semibold text-white">
            Explore my projects
          </a>
          <a href="#skills" className="button-secondary rounded-lg px-6 py-3 font-semibold text-gray-100">
            View skills
          </a>
        </div>
      </div>

      <div className="hero-enter-right relative flex w-full items-center justify-center md:w-2/5">
        <div className="anime-orbit-card relative flex aspect-square w-full max-w-[360px] items-center justify-center overflow-hidden rounded-[2rem] border border-violet-400/30 p-8">
          <div className="orbit-ring orbit-ring-one" />
          <div className="orbit-ring orbit-ring-two" />
          <div className="relative z-10 flex flex-col items-center gap-5 text-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-cyan-300/40 bg-[#100a2c]/80 shadow-[0_0_55px_rgba(104,75,255,0.35)]">
              <FaLaptopCode className="h-14 w-14 text-cyan-200" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.35em] text-cyan-200">PLAYER PROFILE</p>
              <h2 className="mt-2 text-2xl font-bold text-white">Developer in progress</h2>
              <p className="mt-2 text-sm text-gray-400">Learn · Build · Improve</p>
            </div>
            <div className="flex gap-3 text-violet-200">
              <FaCode aria-label="Coding" />
              <FaGamepad aria-label="Gaming" />
              <FaLaptopCode aria-label="Development" />
            </div>
          </div>
          <span className="absolute left-5 top-5 text-[10px] tracking-[0.25em] text-violet-200/70">LVL 01</span>
          <span className="absolute bottom-5 right-5 text-[10px] tracking-[0.25em] text-cyan-200/70">READY TO BUILD</span>
        </div>
      </div>
    </section>
  );
};
