"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Cloud,
  Code2,
  Database,
  Eye,
  Globe,
  Layers,
  Server,
  Sparkles,
  Table2,
  Webhook,
  Wrench,
} from "lucide-react";
import {
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiJavascript,
  SiNextdotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSqlalchemy,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";
import { portfolio, type SkillCategory } from "@/data/portfolio";

type IconComponent = ComponentType<{ size?: number; className?: string }>;

const categoryIcons: Record<SkillCategory["key"], IconComponent> = {
  aiMl: Brain,
  computerVision: Eye,
  frontend: Globe,
  backend: Server,
  databaseTools: Wrench,
  cloudLearning: Cloud,
};

const techIcons: Record<string, IconComponent> = {
  python: SiPython,
  brain: Brain,
  layers: Layers,
  sparkles: Sparkles,
  scikitlearn: SiScikitlearn,
  tensorflow: SiTensorflow,
  pandas: SiPandas,
  numpy: SiNumpy,
  opencv: SiOpencv,
  eye: Eye,
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  javascript: SiJavascript,
  fastapi: SiFastapi,
  flask: SiFlask,
  webhook: Webhook,
  database: Database,
  sql: Table2,
  sqlalchemy: SiSqlalchemy,
  git: SiGit,
  github: SiGithub,
  cloud: Cloud,
  code: Code2,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/[0.06] px-6 py-24 sm:py-32"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.04] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            02 / Tech Stack
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Skills &amp; Technologies
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Core technologies and tools I use across machine learning, computer
            vision, and full-stack web development — organized by domain.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.skillCategories.map((category, index) => {
            const CategoryIcon = categoryIcons[category.key];

            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#080c14]/75 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#0b101b]"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors group-hover:border-emerald-400/30 group-hover:text-emerald-400">
                    <CategoryIcon size={20} />
                  </div>

                  <span className="font-mono text-xs text-slate-600">
                    0{index + 1}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {category.description}
                </p>

                {/* Technology Badges */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((item) => {
                    const TechIcon = techIcons[item.icon] ?? Code2;
                    return (
                      <div
                        key={`${category.key}-${item.name}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 transition group-hover:border-white/15"
                      >
                        <TechIcon size={14} className="shrink-0 text-emerald-400" />
                        <span>{item.name}</span>
                        {item.badge && (
                          <span className="rounded bg-amber-400/15 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
