import Link from "next/link";

export const Footer = () => (
  <footer className="border-t border-violet-300/10 bg-[#050216]/80 px-6 py-8 text-gray-400">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
      <div>
        <p className="font-semibold text-gray-200">Dinesh Panigrahi</p>
        <p className="mt-1 text-sm">Computer Science & Engineering Student</p>
      </div>
      <div className="flex flex-wrap justify-center gap-5 text-sm">
        <Link href="#about-me" className="transition hover:text-cyan-200">About</Link>
        <Link href="#skills" className="transition hover:text-cyan-200">Skills</Link>
        <Link href="#education" className="transition hover:text-cyan-200">Education</Link>
        <Link href="#projects" className="transition hover:text-cyan-200">Projects</Link>
        <Link href="#profiles" className="transition hover:text-cyan-200">Profiles</Link>
        <Link href="#contact" className="transition hover:text-cyan-200">Contact</Link>
      </div>
      <p className="text-xs">© {new Date().getFullYear()} Dinesh Panigrahi</p>
    </div>
  </footer>
);
