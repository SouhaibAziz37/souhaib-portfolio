"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Bot,
  Eye,
  Globe,
  Server,
  Database,
  Wrench,
} from "lucide-react";

import { portfolio } from "@/data/portfolio";

const skillCategories = [
  {
    key: "ai",
    title: "AI & Machine Learning",
    icon: Brain,
    description: "Building and training intelligent systems.",
  },
  {
    key: "genai",
    title: "Generative AI",
    icon: Bot,
    description: "Working with LLMs and AI-powered applications.",
  },
  {
    key: "computerVision",
    title: "Computer Vision",
    icon: Eye,
    description: "Creating systems that understand visual data.",
  },
  {
    key: "web",
    title: "Web Development",
    icon: Globe,
    description: "Building modern and responsive web applications.",
  },
  {
    key: "backend",
    title: "Backend & APIs",
    icon: Server,
    description: "Connecting applications through APIs and services.",
  },
  {
    key: "databases",
    title: "Databases",
    icon: Database,
    description: "Working with relational databases and data.",
  },
  {
    key: "tools",
    title: "Tools & Development",
    icon: Wrench,
    description: "Tools that power my development workflow.",
  },
] as const;

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-32"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
         

          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Skills & Technologies
          </h2>

          <p className="mt-5 max-w-2xl text-gray-500">
            Technologies I use to design, develop, and experiment
            with intelligent systems.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            const skills =
              portfolio.skills[
                category.key as keyof typeof portfolio.skills
              ];

            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/[0.04]"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                    <Icon
                      size={21}
                      className="text-gray-300 transition-colors group-hover:text-green-400"
                    />
                  </div>

                  <span className="font-mono text-xs text-gray-700">
                    0{index + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-6 text-lg font-semibold">
                  {category.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {category.description}
                </p>

                {/* Skill Bars */}
                <div className="mt-7 space-y-5">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono text-xs text-gray-400">
                          {skill.name}
                        </span>

                        <span className="font-mono text-xs text-gray-600">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{
                            width: `${skill.level}%`,
                          }}
                          viewport={{
                            once: true,
                          }}
                          transition={{
                            duration: 1,
                            delay: 0.2,
                            ease: "easeOut",
                          }}
                          className="h-full rounded-full bg-green-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex items-center gap-2 font-mono text-xs text-gray-600"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

          <span>
            proficiency.levels: self_assessed
          </span>
        </motion.div>
      </div>
    </section>
  );
}