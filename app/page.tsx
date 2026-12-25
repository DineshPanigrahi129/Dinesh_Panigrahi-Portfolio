import { AboutMe } from "@/components/main/about-me";
import { Contact } from "@/components/main/contact";
import { Education } from "@/components/main/education";
import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { Profiles } from "@/components/main/profiles";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";

export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <Hero />
      <AboutMe />
      <Skills />
      <Education />
      <Encryption />
      <Projects />
      <Profiles />
      <Contact />
    </main>
  );
}
