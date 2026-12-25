import { FaEnvelope, FaLinkedinIn, FaPhone, FaRegPaperPlane } from "react-icons/fa";
import { ScrollReveal } from "@/components/sub/scroll-reveal";

export const Contact = () => (
  <section id="contact" className="mx-auto w-full max-w-5xl scroll-mt-32 px-6 pt-10 pb-24 sm:px-10">
    <ScrollReveal>
      <div className="rounded-3xl border border-red-300/20 bg-[radial-gradient(ellipse_at_top,rgba(190,18,46,.18),rgba(12,7,9,.94)_68%)] px-6 py-12 text-center shadow-[0_20px_70px_rgba(0,0,0,.24)] sm:px-12">
        <FaRegPaperPlane aria-hidden="true" className="mx-auto mb-6 h-8 w-8 text-red-300" />
        <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-red-300">LET&apos;S CONNECT</p>
        <h2 className="section-heading text-3xl font-bold text-white sm:text-5xl">Have an idea? <span className="gradient-text">Let&apos;s talk.</span></h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-300">
          I&apos;m open to learning opportunities, collaboration and meaningful software projects.
          Reach out by email or connect with me professionally on LinkedIn.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="mailto:manjulapanigrahi007@gmail.com" className="button-primary inline-flex items-center gap-2 rounded-lg px-5 py-3 font-semibold text-white"><FaEnvelope aria-hidden="true" /> Email me</a>
          <a href="https://www.linkedin.com/in/dinesh-panigrahi-378b2a3a2/" target="_blank" rel="noreferrer" className="button-secondary inline-flex items-center gap-2 rounded-lg px-5 py-3 font-semibold text-gray-100"><FaLinkedinIn aria-hidden="true" /> LinkedIn</a>
          <a href="tel:+916305091833" className="button-secondary inline-flex items-center gap-2 rounded-lg px-5 py-3 font-semibold text-gray-100"><FaPhone aria-hidden="true" /> Call</a>
        </div>
        <p className="mt-6 text-sm text-gray-500">Visakhapatnam, Andhra Pradesh, India · +91 63050 91833</p>
      </div>
    </ScrollReveal>
  </section>
);
