"use client";

import { motion } from "framer-motion";
import { FaBolt, FaCodeBranch, FaLightbulb } from "react-icons/fa";
import { slideInFromTop } from "@/lib/motion";

export const Encryption = () => {
  return (
    <section className="relative isolate flex min-h-[440px] w-full items-center justify-center overflow-hidden px-6 py-24">
      <video loop muted autoPlay playsInline preload="none" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25">
        <source src="/videos/encryption-bg.webm" type="video/webm" />
      </video>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#030014] via-[#100629]/90 to-[#030014]" />
      <div className="max-w-4xl text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInFromTop}>
          <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-cyan-200">THE WAY I BUILD</p>
          <h2 className="section-heading text-3xl font-bold text-white sm:text-5xl">
            Learn. Create. <span className="gradient-text">Evolve.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            Every project is a chance to experiment, solve a real problem and level up. I believe in learning by doing and improving one build at a time.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            { icon: FaLightbulb, title: "Stay curious", text: "Explore ideas and technologies." },
            { icon: FaCodeBranch, title: "Build things", text: "Turn concepts into working projects." },
            { icon: FaBolt, title: "Keep improving", text: "Learn from every iteration." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="skill-panel rounded-xl border border-violet-300/20 bg-[#09051f]/70 p-5 backdrop-blur-md">
              <Icon className="mx-auto mb-3 h-6 w-6 text-cyan-200" />
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm text-gray-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
