"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Terminal } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-32"
    >
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/5 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header */}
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
              Let&apos;s build something.
            </h2>
          </div>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-500">
            Interested in AI, Generative AI, machine learning,
            computer vision, or intelligent web applications?
            Let&apos;s connect and build something useful.
          </p>
        </motion.div>

        {/* Terminal Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]"
        >
          {/* Terminal Header */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.02] px-5 py-4">
            <span className="h-3 w-3 rounded-full bg-red-400/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
            <span className="h-3 w-3 rounded-full bg-green-400/70" />

            <span className="ml-3 font-mono text-xs text-gray-600">
              contact.sh
            </span>
          </div>

          {/* Terminal Content */}
          <div className="p-6 sm:p-8">
            <div className="font-mono text-sm leading-8">
              <p>
                <span className="text-green-400">
                  souhaib@portfolio
                </span>
                <span className="text-gray-500">
                  :~$
                </span>{" "}
                <span className="text-gray-300">
                  ./connect.sh
                </span>
              </p>

              <p className="mt-4 text-gray-500">
                Initializing connection...
              </p>

              <p className="text-gray-500">
                Available channels:
              </p>
            </div>

            {/* Contact Links */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {/* Email */}
              <a
                href="mailto:Souhaibazizofficial@gmail.com"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/30 hover:bg-green-400/[0.03]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                    <Mail
                      size={18}
                      className="text-gray-400 transition group-hover:text-green-400"
                    />
                  </div>

                  <div>
                    <p className="font-mono text-xs text-gray-600">
                      channel
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-300">
                      Email
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={17}
                  className="text-gray-600 transition group-hover:text-green-400"
                />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/SouhaibAziz37"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/30 hover:bg-green-400/[0.03]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                    <FaGithub
                      size={18}
                      className="text-gray-400 transition group-hover:text-green-400"
                    />
                  </div>

                  <div>
                    <p className="font-mono text-xs text-gray-600">
                      channel
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-300">
                      GitHub
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={17}
                  className="text-gray-600 transition group-hover:text-green-400"
                />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/souhaib-aziz-9363353a7/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/30 hover:bg-green-400/[0.03]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                    <FaLinkedinIn
                      size={18}
                      className="text-gray-400 transition group-hover:text-green-400"
                    />
                  </div>

                  <div>
                    <p className="font-mono text-xs text-gray-600">
                      channel
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-300">
                      LinkedIn
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={17}
                  className="text-gray-600 transition group-hover:text-green-400"
                />
              </a>
            </div>

            {/* Terminal Prompt */}
            <div className="mt-8 border-t border-white/10 pt-6 font-mono text-sm">
              <span className="text-green-400">
                souhaib@portfolio
              </span>
              <span className="text-gray-500">
                :~$
              </span>{" "}
              <span className="text-gray-300">
                echo &quot;Ready to connect&quot;
              </span>

              <p className="mt-2 text-green-400">
                Ready to connect.
                <span className="ml-1 animate-pulse">▋</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}