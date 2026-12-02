"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Eye,
  GraduationCap,
  Terminal,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";

const focusCards = [
  {
    icon: GraduationCap,
    title: "Education",
    subtitle: `${portfolio.personal.education.degree} · AI Specialization`,
    detail: portfolio.personal.education.institution,
  },
  {
    icon: BrainCircuit,
    title: "AI & Generative AI",
    subtitle: "Machine Learning, Deep Learning, LLM Applications",
    detail: "Applied modeling, prompt workflows & intelligent tooling",
  },
  {
    icon: Eye,
    title: "Computer Vision",
    subtitle: "OpenCV, MediaPipe & Video Analysis",
    detail: "Real-time hand tracking, gesture interfaces & pose estimation",
  },
  {
    icon: Code2,
    title: "Full-Stack Web",
    subtitle: "React, Next.js, TypeScript, FastAPI & SQL Server",
    detail: "Connecting ML pipelines to clean web interfaces",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.06] px-6 py-24 sm:py-32"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.04] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            01 / Background
          </p>

          <div className="mt-3 flex items-center gap-3.5">
            <Terminal size={28} className="text-slate-400" />
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              About Me
            </h2>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_0.85fr]">
          {/* Narrative Terminal Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#080c14]/80 p-7 sm:p-9"
          >
            <div>
              <div className="font-mono text-xs text-slate-500 sm:text-sm">
                <span className="text-emerald-400">souhaib@dev</span>
                <span>:~$ cat about.txt</span>
              </div>

              <div className="mt-6 space-y-5 text-base leading-8 text-slate-400">
                <p>
                  I&apos;m{" "}
                  <span className="font-medium text-white">Souhaib Aziz</span>,
                  a{" "}
                  <span className="text-slate-200">
                    BSCS student specializing in Artificial Intelligence
                  </span>{" "}
                  at Barani Institute of Information Technology and an aspiring{" "}
                  <span className="text-slate-200">AI &amp; Web Developer</span>
                  .
                </p>

                <p>
                  My practical development work spans{" "}
                  <span className="text-slate-200">
                    artificial intelligence, machine learning, computer vision,
                    generative AI, and full-stack web development
                  </span>
                  . I focus on turning models and algorithms into usable
                  software — from real-time MediaPipe and OpenCV tools to
                  API-driven web applications built with Next.js, TypeScript,
                  and FastAPI.
                </p>

                <p>
                  For my Final Year Project,{" "}
                  <span className="text-slate-200">Batting Craft</span>, I am
                  combining computer vision pose analysis and machine learning
                  with a modern web stack and SQL Server backend to evaluate
                  cricket batting technique from video.
                </p>

                <p>
                  I enjoy solving concrete engineering problems, keeping my code
                  structured and maintainable, and continuously expanding my
                  skill set across applied AI, backend APIs, and cloud
                  fundamentals.
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-5 font-mono text-xs text-slate-500">
              <span className="text-emerald-400">souhaib@dev</span>
              <span>:~$ </span>
              <span className="text-slate-300">./build_and_iterate.sh</span>
              <span className="ml-2 animate-pulse text-emerald-400">█</span>
            </div>
          </motion.div>

          {/* Focus & Education Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
          >
            {focusCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="group rounded-2xl border border-white/10 bg-[#080c14]/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/30 hover:bg-white/[0.03]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-emerald-400 transition group-hover:border-emerald-400/30">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">
                        {card.subtitle}
                      </p>
                      <p className="mt-1.5 font-mono text-xs text-slate-500">
                        {card.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Qualitative Focus Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
            <p className="font-mono text-xs text-slate-500">primary_focus</p>
            <p className="mt-1.5 text-base font-semibold text-white">
              Applied AI &amp; Full-Stack Web
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
            <p className="font-mono text-xs text-slate-500">capstone_fyp</p>
            <p className="mt-1.5 text-base font-semibold text-white">
              Batting Craft (CV + ML)
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
            <p className="font-mono text-xs text-slate-500">workflow</p>
            <p className="mt-1.5 text-base font-semibold text-white">
              Research → Prototype → Refine
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
