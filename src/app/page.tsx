"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Terminal from "@/components/Terminal";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { portfolio } from "@/data/portfolio";

const heroTechnologies = [
  "Python",
  "Machine Learning",
  "OpenCV & MediaPipe",
  "Next.js & React",
  "TypeScript",
  "FastAPI",
];

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-[#05070c] text-slate-100">
      <Navbar />

      {/* ================================================== */}
      {/* HERO */}
      {/* ================================================== */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28 sm:pt-32">
        {/* Subtle Background Grid */}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
          aria-hidden="true"
        />

        {/* Restrained Ambient Lighting */}
        <div
          className="pointer-events-none absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-sky-500/[0.08] blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-1/4 h-[380px] w-[380px] rounded-full bg-emerald-500/[0.06] blur-[130px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Left Column: Identity, Value Proposition & CTAs */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-slate-300"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>BSCS (AI) · Open to Internships, Junior Roles & Freelance</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.08]"
            >
              {portfolio.personal.name}
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-3 text-2xl font-semibold tracking-tight text-emerald-400 sm:text-3xl"
            >
              {portfolio.personal.role}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="mt-5 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8"
            >
              I build practical software at the intersection of{" "}
              <span className="text-slate-200">
                artificial intelligence, computer vision, and full-stack web
                development
              </span>{" "}
              — turning machine learning models and LLM workflows into clean,
              usable applications.
            </motion.p>

            {/* Core Technologies */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {heroTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                View My Projects
                <ArrowRight size={16} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-sm font-medium text-emerald-300 transition hover:border-emerald-400/50 hover:bg-emerald-400/15"
              >
                <Mail size={16} />
                Contact Me
              </a>

              <div className="flex items-center gap-2.5">
                <a
                  href={portfolio.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit GitHub profile"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                >
                  <FaGithub size={16} />
                  <span>GitHub</span>
                </a>

                <a
                  href={portfolio.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit LinkedIn profile"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                >
                  <FaLinkedinIn size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="w-full"
          >
            <Terminal />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-slate-500 transition hover:text-slate-300 sm:block"
        >
          <ArrowDown size={20} />
        </motion.a>
      </section>

      {/* ================================================== */}
      {/* ABOUT */}
      {/* ================================================== */}
      <About />

      {/* ================================================== */}
      {/* SKILLS */}
      {/* ================================================== */}
      <Skills />

      {/* ================================================== */}
      {/* PROJECTS */}
      {/* ================================================== */}
      <Projects />

      {/* ================================================== */}
      {/* CONTACT */}
      {/* ================================================== */}
      <Contact />

      {/* ================================================== */}
      {/* FOOTER */}
      {/* ================================================== */}
      <footer className="border-t border-white/[0.08] px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {portfolio.personal.name} ·{" "}
            {portfolio.personal.role}
          </p>

          <div className="flex items-center gap-5 font-mono text-xs">
            <a
              href={portfolio.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-slate-300"
            >
              GitHub
            </a>
            <a
              href={portfolio.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-slate-300"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${portfolio.personal.email}`}
              className="transition hover:text-slate-300"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
