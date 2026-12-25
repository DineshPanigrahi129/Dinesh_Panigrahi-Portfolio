import Image from "next/image";
import { SparklesIcon } from "@heroicons/react/24/solid";
import { FaCode, FaGamepad, FaLaptopCode } from "react-icons/fa";
import { assetPath } from "@/lib/asset-path";
export const HeroContent = () => (
  <section className="hero-content relative z-10 mx-auto flex min-h-[760px] w-full max-w-7xl flex-col items-center justify-center gap-12 px-6 pb-24 pt-32 md:flex-row md:px-12 lg:px-20">
    <div className="flex w-full flex-col justify-center gap-6 text-center md:w-3/5 md:text-left">
      <div className="hero-enter-top welcome-box mx-auto w-fit border border-red-400/25 px-4 py-2 md:mx-0">
        <SparklesIcon className="mr-2 h-5 w-5 text-red-300" />
        <span className="welcome-text text-xs tracking-[0.18em]">B.TECH CSE · SOFTWARE DEVELOPMENT</span>
      </div>

      <div className="hero-enter-left flex flex-col gap-3 text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
        <span className="text-sm font-medium uppercase tracking-[0.35em] text-gray-400">Hey, I&apos;m</span>
        <span>Dinesh <span className="gradient-text">Panigrahi.</span></span>
        <span className="text-2xl font-semibold text-gray-200 sm:text-3xl">B.Tech CSE Student</span>
      </div>

      <p className="hero-enter-left hero-enter-delay-2 mx-auto max-w-2xl text-base leading-8 text-gray-300 md:mx-0 md:text-lg">
        I&apos;m a Computer Science and Engineering student at NSRIT, exploring software development,
        web applications and AI-assisted tools. I enjoy solving problems, experimenting with ideas
        and learning by building.
      </p>

      <div className="hero-enter-left hero-enter-delay-3 flex flex-wrap items-center justify-center gap-3 md:justify-start">
        <a href="#projects" className="button-primary rounded-lg px-6 py-3 font-semibold text-white">Explore my projects</a>
        <a href="#skills" className="button-secondary rounded-lg px-6 py-3 font-semibold text-gray-100">View skills</a>
      </div>
    </div>

    <div className="hero-enter-right relative flex w-full items-center justify-center md:w-2/5">
      <div className="profile-frame relative aspect-[4/5] w-full max-w-[350px] overflow-hidden rounded-[2rem] border border-red-400/35 bg-[#100609] shadow-[0_0_70px_rgba(220,20,50,.22),inset_0_0_35px_rgba(239,35,60,.08)]">
        <div className="pointer-events-none absolute -inset-8 z-20 rounded-[2.5rem] border border-red-500/10" />
        <Image
  src={assetPath("/profile/dinesh-panigrahi.webp")}
  alt="Portrait of Dinesh Panigrahi"
  fill
  priority
  sizes="(max-width: 768px) 80vw, 350px"
  className="object-cover object-[center_48%]"
/>
        <div className="profile-photo-tint absolute inset-0 z-10" />
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#080506]/85 via-[#080506]/48 to-transparent px-6 pb-6 pt-20">
          <p className="text-[10px] font-semibold tracking-[0.32em] text-red-300">PLAYER PROFILE</p>
          <h2 className="mt-2 text-2xl font-bold text-white">Dinesh Panigrahi</h2>
          <p className="mt-1 text-sm text-gray-300">Developer in progress · Learn · Build · Improve</p>
          <div className="mt-4 flex items-center gap-4 text-red-200">
            <FaCode aria-label="Coding" />
            <FaGamepad aria-label="Gaming" />
            <FaLaptopCode aria-label="Development" />
            <span className="ml-auto text-[9px] tracking-[0.22em] text-red-200/75">READY TO BUILD</span>
          </div>
        </div>
        <span className="absolute left-5 top-5 z-20 rounded-full border border-red-300/30 bg-black/50 px-3 py-1 text-[10px] tracking-[0.25em] text-red-100 backdrop-blur-md">CSE / 01</span>
      </div>
    </div>
  </section>
);
