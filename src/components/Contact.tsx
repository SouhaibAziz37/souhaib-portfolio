"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
  Terminal,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { portfolio } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [inquiryType, setInquiryType] = useState("Hiring / Opportunity");
  const [message, setMessage] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${portfolio.personal.email}`;
    }
  };

  const handleComposeMail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `[${inquiryType}] Inquiry from ${senderName.trim() || "Portfolio Visitor"}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\nSent via ${portfolio.personal.name}'s portfolio`
    );

    window.location.href = `mailto:${portfolio.personal.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] px-6 py-24 sm:py-32"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.04] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            04 / Contact
          </p>

          <div className="mt-3 flex items-center gap-3.5">
            <Terminal size={28} className="text-slate-400" />
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s connect.
            </h2>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Available for AI &amp; Web Development roles, internships, and
            select freelance projects. Reach out directly by email or connect
            on GitHub and LinkedIn.
          </p>
        </motion.div>

        {/* Terminal Contact Card + Quick Message Composer */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#080c14]/90"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
              <span className="ml-2 font-mono text-xs text-slate-400">
                contact.sh
              </span>
            </div>

            <span className="font-mono text-[11px] text-emerald-400">
              status: open_to_work
            </span>
          </div>

          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.05fr]">
            {/* Left: Direct Channels */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs leading-7 sm:text-sm">
                  <p>
                    <span className="text-emerald-400">souhaib@portfolio</span>
                    <span className="text-slate-500">:~$ </span>
                    <span className="text-slate-200">./connect.sh</span>
                  </p>
                  <p className="mt-2 text-slate-400">
                    Verified communication channels:
                  </p>
                </div>

                {/* Email Highlight Card */}
                <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-emerald-400">
                        <Mail size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-slate-500">
                          direct_email
                        </p>
                        <a
                          href={`mailto:${portfolio.personal.email}`}
                          className="block truncate text-sm font-medium text-white transition hover:text-emerald-300"
                        >
                          {portfolio.personal.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-emerald-400/30 hover:text-emerald-300"
                    >
                      {copied ? (
                        <>
                          <Check size={13} className="text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <a
                    href={portfolio.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4 transition hover:-translate-y-0.5 hover:border-emerald-400/30 hover:bg-emerald-400/[0.03]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition group-hover:text-emerald-400">
                        <FaGithub size={18} />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] text-slate-500">
                          repositories
                        </p>
                        <p className="text-sm font-medium text-white">
                          GitHub
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-500 transition group-hover:text-emerald-400"
                    />
                  </a>

                  <a
                    href={portfolio.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4 transition hover:-translate-y-0.5 hover:border-emerald-400/30 hover:bg-emerald-400/[0.03]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition group-hover:text-emerald-400">
                        <FaLinkedinIn size={18} />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] text-slate-500">
                          professional
                        </p>
                        <p className="text-sm font-medium text-white">
                          LinkedIn
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-500 transition group-hover:text-emerald-400"
                    />
                  </a>
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5 font-mono text-xs text-slate-500">
                <span className="text-emerald-400">souhaib@portfolio</span>
                <span>:~$ </span>
                <span className="text-slate-300">
                  echo &quot;Ready to connect&quot;
                </span>
                <span className="ml-1 animate-pulse text-emerald-400">▋</span>
              </div>
            </div>

            {/* Right: Quick Email Composer */}
            <form
              onSubmit={handleComposeMail}
              className="rounded-xl border border-white/10 bg-[#05080f]/80 p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-white">
                  Send an Email Draft
                </h3>
                <span className="font-mono text-[11px] text-slate-500">
                  Opens your mail app
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-slate-400"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Alex / Recruiter"
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block font-mono text-xs text-slate-400"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0b101b] px-3.5 py-2.5 text-sm text-white focus:border-emerald-400/50 focus:outline-none"
                    >
                      <option value="Hiring / Opportunity">
                        Hiring / Opportunity
                      </option>
                      <option value="Freelance Project">
                        Freelance Project
                      </option>
                      <option value="AI / Web Collaboration">
                        AI / Web Collaboration
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, project scope, or questions..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                  >
                    <Send size={15} />
                    Compose Email
                  </button>

                  {submittedNotice && (
                    <span className="font-mono text-xs text-emerald-400">
                      Opening mail client...
                    </span>
                  )}
                </div>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
