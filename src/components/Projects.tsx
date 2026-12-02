"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Terminal,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  portfolio,
  type FeaturedProject,
  type ProjectItem,
} from "@/data/portfolio";

type SelectedModal =
  | { kind: "featured"; data: FeaturedProject }
  | { kind: "project"; data: ProjectItem }
  | null;

export default function Projects() {
  const [selected, setSelected] = useState<SelectedModal>(null);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  const featured = portfolio.featuredProject;

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] px-6 py-24 sm:py-32"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.04] blur-[150px]"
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
            03 / Selected Work
          </p>

          <div className="mt-3 flex items-center gap-3.5">
            <Terminal className="text-slate-400" size={28} />
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Projects &amp; Case Study
            </h2>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Practical systems combining computer vision, machine learning,
            generative AI, and modern full-stack web engineering.
          </p>
        </motion.div>

        {/* ================================================== */}
        {/* FEATURED CASE STUDY: BATTING CRAFT */}
        {/* ================================================== */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="relative mt-12 overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-b from-[#0b1320]/90 to-[#080c14]/95 p-7 sm:p-9"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
              <Layers size={13} />
              {featured.badge}
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-xs text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              {featured.status}
            </span>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-start">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {featured.name}
              </h3>
              <p className="mt-1.5 font-mono text-sm text-emerald-400">
                {featured.subtitle}
              </p>

              <p className="mt-4 text-base leading-7 text-slate-300">
                {featured.summary}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Problem
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {featured.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Solution
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {featured.solution}
                  </p>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mt-6 flex flex-wrap gap-2">
                {featured.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Case Study Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setSelected({ kind: "featured", data: featured })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 font-mono text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  <ExternalLink size={14} />
                  View Case Study
                </button>

                {featured.github && (
                  <a
                    href={featured.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 font-mono text-xs text-slate-300 transition hover:border-white/20 hover:bg-white/5 hover:text-white"
                  >
                    <FaGithub size={14} />
                    GitHub
                  </a>
                )}

                {featured.liveDemo && (
                  <a
                    href={featured.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 font-mono text-xs text-emerald-300 transition hover:bg-emerald-400/20"
                  >
                    <ArrowUpRight size={14} />
                    Live Demo
                  </a>
                )}

                <span className="font-mono text-xs text-slate-500">
                  Private FYP repository · Active development
                </span>
              </div>
            </div>

            {/* Architecture Overview Box */}
            <div className="rounded-xl border border-white/10 bg-[#05080f]/80 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                System Architecture
              </p>

              <div className="mt-4 space-y-3">
                {featured.architecture.map((layer) => (
                  <div
                    key={layer.layer}
                    className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white">
                        {layer.layer}
                      </span>
                      <span className="font-mono text-[11px] text-emerald-400">
                        {layer.stack}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-5 text-slate-400">
                      {layer.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.article>

        {/* ================================================== */}
        {/* VERIFIED PROJECTS GRID */}
        {/* ================================================== */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {portfolio.projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#080c14]/75 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#0b101b] sm:p-7"
            >
              <div>
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-xs text-slate-500">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span className="h-px w-5 bg-white/15" />
                    <span className="text-slate-400">{project.category}</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {project.status}
                  </span>
                </div>

                {/* Title & Summary */}
                <h3 className="mt-5 text-xl font-bold text-white transition-colors group-hover:text-emerald-300 sm:text-2xl">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {project.summary}
                </p>

                {/* Problem / Solution concise preview */}
                <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <p className="text-xs leading-5 text-slate-400">
                    <span className="font-mono font-medium text-slate-300">
                      Approach:{" "}
                    </span>
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-slate-300 transition hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                    >
                      <FaGithub size={14} />
                      GitHub
                    </a>
                  )}

                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-2 font-mono text-xs text-emerald-300 transition hover:bg-emerald-400/20"
                    >
                      <ArrowUpRight size={14} />
                      Live Demo
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setSelected({ kind: "project", data: project })
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 font-mono text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                  >
                    <ExternalLink size={13} />
                    View Details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 text-center"
        >
          <a
            href={portfolio.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-3 font-mono text-xs text-slate-300 transition hover:border-emerald-400/30 hover:text-emerald-300"
          >
            <FaGithub size={16} />
            <span>Explore all repositories on GitHub</span>
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>

      {/* ================================================== */}
      {/* PROJECT / CASE STUDY MODAL */}
      {/* ================================================== */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#090e18] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-emerald-400">
                    {selected.kind === "featured"
                      ? selected.data.badge
                      : `${selected.data.category} · ${selected.data.status}`}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-2 text-2xl font-bold text-white sm:text-3xl"
                  >
                    {selected.data.name}
                  </h3>
                  {selected.kind === "featured" && (
                    <p className="mt-1 text-sm text-slate-400">
                      {selected.data.subtitle}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-white/20 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Problem
                  </h4>
                  <p className="mt-1.5 text-sm leading-6 text-slate-300">
                    {selected.data.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Solution &amp; Implementation
                  </h4>
                  <p className="mt-1.5 text-sm leading-6 text-slate-300">
                    {selected.data.solution}
                  </p>
                </div>

                {selected.kind === "featured" && (
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Architecture Layers
                    </h4>
                    <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                      {selected.data.architecture.map((item) => (
                        <div
                          key={item.layer}
                          className="rounded-xl border border-white/10 bg-white/[0.02] p-3"
                        >
                          <p className="text-xs font-semibold text-white">
                            {item.layer}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-emerald-400">
                            {item.stack}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {item.role}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Key Highlights
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {selected.data.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-emerald-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Tech Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selected.data.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Links */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-3">
                  {selected.data.github && (
                    <a
                      href={selected.data.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white transition hover:border-emerald-400/40 hover:bg-emerald-400/10"
                    >
                      <FaGithub size={15} />
                      View Repository
                    </a>
                  )}

                  {selected.data.liveDemo && (
                    <a
                      href={selected.data.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2 font-mono text-xs font-semibold text-slate-950 transition hover:bg-emerald-300"
                    >
                      <ArrowUpRight size={15} />
                      Open Live Demo
                    </a>
                  )}

                  {!selected.data.github && !selected.data.liveDemo && (
                    <span className="font-mono text-xs text-slate-400">
                      Status: {selected.data.status} (no public deployment URL)
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-xl border border-white/10 px-4 py-2 font-mono text-xs text-slate-400 transition hover:border-white/20 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
