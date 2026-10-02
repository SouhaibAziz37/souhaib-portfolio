"use client";

import { motion } from "framer-motion";
import { ArrowDown, Terminal as TerminalIcon } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import About from "@/components/About";
import Terminal from "@/components/Terminal";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      {/* Navigation */}
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2 font-mono text-sm">
            <TerminalIcon size={18} />

            <span>souhaib.dev</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden gap-6 text-sm text-gray-400 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>

            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>

            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>

            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* ================================================== */}
      {/* HERO */}
      {/* ================================================== */}

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
        {/* Background Grid */}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"
          aria-hidden="true"
        />

        {/* Background Glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-5xl">
          {/* Terminal Command */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 font-mono text-sm text-gray-500"
          >
            <span className="text-green-400">souhaib@portfolio</span>

            <span>:~$ </span>

            <span className="text-gray-300">whoami</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.15,
            }}
            className="max-w-4xl text-5xl font-bold tracking-tight sm:text-7xl"
          >
            Souhaib Aziz
          </motion.h1>

          {/* Role */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.25,
            }}
            className="mt-4 text-2xl font-semibold text-gray-400 sm:text-4xl"
          >
            AI & Generative AI Developer
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.35,
            }}
            className="mt-6 max-w-2xl text-lg leading-8 text-gray-500"
          >
            Building intelligent systems with AI, machine learning, computer
            vision, and modern web technologies.
          </motion.p>

          {/* Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.45,
            }}
            className="relative z-20 mt-10 pointer-events-auto"
          >
            <Terminal />
          </motion.div>

          {/* Social / CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.55,
            }}
            className="mt-8 flex flex-wrap gap-4"
          >
            {/* Projects */}
            <a
              href="#projects"
              className="rounded-lg bg-white px-6 py-3 font-medium text-black transition hover:bg-gray-200"
            >
              Explore Projects
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/SouhaibAziz37"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 font-medium transition hover:bg-white/5"
            >
              <FaGithub size={18} />
              GitHub
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/souhaib-aziz-9363353a7/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 font-medium transition hover:bg-white/5"
            >
              <FaLinkedinIn size={18} />
              LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600"
        >
          <ArrowDown size={20} />
        </motion.div>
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

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-gray-600 sm:flex-row">
          <p>© 2026 Souhaib Aziz</p>

          <p className="font-mono">Built with Next.js</p>
        </div>
      </footer>
    </main>
  );
}
