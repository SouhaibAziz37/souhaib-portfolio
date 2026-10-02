"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Cpu,
  GraduationCap,
  Terminal,
} from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-32"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/5 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="mt-3 flex items-center gap-4">
            <Terminal
              size={30}
              className="text-gray-500"
            />

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              About Me
            </h2>
          </div>
        </motion.div>

        {/* Main content */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-9"
          >
            <div className="font-mono text-sm text-gray-600">
              <span className="text-green-400">souhaib@dev</span>
              <span>:~$ cat about.txt</span>
            </div>

            <div className="mt-7 space-y-5 leading-8 text-gray-400">
              <p>
                I'm <span className="font-medium text-white">Souhaib Aziz</span>,
                an AI & Generative AI Developer focused on building
                intelligent software systems and exploring practical
                applications of artificial intelligence.
              </p>

              <p>
                My interests span{" "}
                <span className="text-gray-200">
                  machine learning, generative AI, computer vision,
                  LLMs, and AI-powered applications
                </span>
                . I enjoy turning ideas into working prototypes and
                continuously experimenting with new technologies.
              </p>

              <p>
                Alongside AI, I work with modern web technologies to
                build interfaces and applications that connect
                intelligent systems with real-world users.
              </p>

              <p>
                I'm currently focused on strengthening my practical
                skills, building meaningful projects, and becoming a
                market-ready AI developer.
              </p>
            </div>

            {/* Terminal command */}
            <div className="mt-8 border-t border-white/10 pt-6 font-mono text-xs text-gray-600">
              <span className="text-green-400">souhaib@dev</span>
              <span>:~$ </span>
              <span className="text-gray-400">
                ./keep_learning.sh
              </span>
              <span className="ml-2 animate-pulse text-green-400">
                █
              </span>
            </div>
          </motion.div>

          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
          >
            {/* Education */}
            <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/30 hover:bg-white/[0.04]">
              <GraduationCap
                size={24}
                className="text-green-400"
              />

              <h3 className="mt-4 font-semibold text-white">
                Education
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                BS Computer Science
                <br />
                AI Specialization
              </p>

              <p className="mt-2 font-mono text-xs text-gray-600">
                Barani Institute of Information Technology
              </p>
            </div>

            {/* AI */}
            <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/30 hover:bg-white/[0.04]">
              <BrainCircuit
                size={24}
                className="text-green-400"
              />

              <h3 className="mt-4 font-semibold text-white">
                Artificial Intelligence
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Machine Learning, Generative AI,
                <br />
                LLMs & AI Applications
              </p>
            </div>

            {/* Development */}
            <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/30 hover:bg-white/[0.04]">
              <Code2
                size={24}
                className="text-green-400"
              />

              <h3 className="mt-4 font-semibold text-white">
                Development
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Python, TypeScript,
                <br />
                React & Next.js
              </p>
            </div>

            {/* Computer Vision */}
            <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/30 hover:bg-white/[0.04]">
              <Cpu
                size={24}
                className="text-green-400"
              />

              <h3 className="mt-4 font-semibold text-white">
                Computer Vision
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                OpenCV, MediaPipe,
                <br />
                Image Processing
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          <div className="rounded-xl border border-white/10 bg-black/20 p-5">
            <p className="font-mono text-xs text-gray-600">
              focus
            </p>
            <p className="mt-2 text-lg font-semibold text-white">
              AI & GenAI
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/20 p-5">
            <p className="font-mono text-xs text-gray-600">
              building
            </p>
            <p className="mt-2 text-lg font-semibold text-white">
              Intelligent Systems
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/20 p-5">
            <p className="font-mono text-xs text-gray-600">
              mindset
            </p>
            <p className="mt-2 text-lg font-semibold text-white">
              Learn → Build → Improve
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}