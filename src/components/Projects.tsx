"use client";

import { motion } from "framer-motion";
import { ExternalLink, Terminal } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { portfolio } from "@/data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden px-6 py-32"
    >
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/5 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          

          <div className="mt-3 flex items-center gap-4">
            <Terminal
              className="text-gray-500"
              size={30}
            />

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Projects
            </h2>
          </div>

          <p className="mt-5 max-w-2xl text-gray-500">
            A collection of AI, machine learning, computer vision,
            and modern web projects I&apos;ve built and experimented with.
          </p>
        </motion.div>

        {/* Projects List */}
        <div className="mt-16 space-y-6">
          {portfolio.projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04] sm:p-8"
            >
              {/* Project Header */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-gray-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="h-px w-8 bg-white/10" />

                  <span className="font-mono text-xs text-gray-500">
                    project
                  </span>
                </div>

                {/* Status */}
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-50" />

                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                  </span>

                  <span className="text-green-400">
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  {/* Project Name */}
                  <h3 className="text-2xl font-bold transition-colors group-hover:text-green-400 sm:text-3xl">
                    {project.name}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 max-w-2xl leading-7 text-gray-500">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-black/30 px-3 py-1.5 font-mono text-xs text-gray-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Actions */}
                <div className="flex shrink-0 gap-3">
                  {/* GitHub */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 font-mono text-xs text-gray-400 transition hover:border-white/20 hover:bg-white/5 hover:text-white"
                  >
                    <FaGithub size={15} />
                    GitHub
                  </a>

                  {/* View */}
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 font-mono text-xs text-black transition hover:bg-gray-200"
                  >
                    <ExternalLink size={15} />
                    View
                  </button>
                </div>
              </div>

              {/* Bottom Hover Line */}
              <div className="absolute bottom-0 left-0 h-px w-0 bg-green-400 transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/SouhaibAziz37"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-gray-500 transition hover:text-green-400"
          >
            <FaGithub size={17} />

            <span>view_more_on_github</span>

            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}