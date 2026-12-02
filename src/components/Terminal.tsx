"use client";

import { useEffect, useRef, useState } from "react";
import { portfolio } from "@/data/portfolio";

type Output = {
  command: string;
  response: string[];
};

const availableCommands = portfolio.terminal.commands;

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Output[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const getSkills = () => {
    return [
      "Technical Stack:",
      "",
      ...portfolio.skillCategories.map((category) => {
        const names = category.items
          .map((item) =>
            item.badge ? `${item.name} (${item.badge})` : item.name
          )
          .join(", ");
        return `${category.title.padEnd(22)} → ${names}`;
      }),
    ];
  };

  const getProjects = () => {
    const featured = portfolio.featuredProject;
    return [
      "Featured Case Study:",
      `★ ${featured.name} [${featured.status}]`,
      `  ${featured.summary}`,
      `  Stack: ${featured.technologies.join(" · ")}`,
      "",
      "Verified Projects:",
      "",
      ...portfolio.projects.flatMap((project) => [
        `→ ${project.name} (${project.status})`,
        `  ${project.summary}`,
        `  Stack: ${project.technologies.join(" · ")}`,
        ...(project.github ? [`  Repo : ${project.github}`] : []),
        "",
      ]),
    ];
  };

  const getNeofetch = () => {
    return [
      "        ████████████████████",
      "      ██                    ██",
      "    ██      SOUHAIB.DEV       ██",
      "    ██                        ██",
      "      ██                    ██",
      "        ████████████████████",
      "",
      "┌──────────────────────────────────────────┐",
      `│ USER       ${portfolio.personal.name.padEnd(28)}│`,
      `│ ROLE       ${portfolio.personal.role.padEnd(28)}│`,
      `│ DEGREE     ${"BSCS (AI Specialization)".padEnd(28)}│`,
      `│ LOCATION   ${portfolio.personal.location.padEnd(28)}│`,
      `│ STACK      ${"Python / Next.js / FastAPI".padEnd(28)}│`,
      `│ FOCUS      ${"AI / ML / CV / Full-Stack".padEnd(28)}│`,
      `│ FYP        ${"Batting Craft".padEnd(28)}│`,
      "└──────────────────────────────────────────┘",
    ];
  };

  const executeCommand = (command: string) => {
    const cmd = command.trim().toLowerCase();

    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    setCommandHistory((previous) => {
      const updated = [...previous, cmd];
      return updated.slice(-20);
    });

    setHistoryIndex(-1);

    if (cmd === "github") {
      window.open(portfolio.social.github, "_blank", "noopener,noreferrer");
    }

    let response: string[];

    switch (cmd) {
      case "help":
        response = [
          "Available commands:",
          "",
          ...availableCommands
            .filter((item) => item !== "clear")
            .map((item) => `  ${item}`),
          "",
          "Tip: Use ↑ / ↓ for command history.",
          "Tip: Press Tab for autocomplete.",
        ];
        break;

      case "about":
        response = [
          `${portfolio.personal.name} — ${portfolio.personal.role}`,
          `${portfolio.personal.education.degree} (${portfolio.personal.education.specialization})`,
          "",
          portfolio.personal.tagline,
        ];
        break;

      case "whoami":
        response = [
          portfolio.personal.name,
          portfolio.personal.role,
          "BSCS AI Student • Builder • Problem Solver",
        ];
        break;

      case "skills":
        response = getSkills();
        break;

      case "projects":
        response = getProjects();
        break;

      case "contact":
        response = [
          "Available channels:",
          "",
          `Email    → ${portfolio.personal.email}`,
          `GitHub   → ${portfolio.social.github}`,
          `LinkedIn → ${portfolio.social.linkedin}`,
        ];
        break;

      case "neofetch":
        response = getNeofetch();
        break;

      case "date":
        response = [new Date().toString()];
        break;

      case "github":
        response = [`Opening ${portfolio.social.github}...`];
        break;

      default:
        response = [
          `Command not found: ${cmd}`,
          "",
          "Type 'help' to see available commands.",
        ];
    }

    setHistory((previous) => [
      ...previous,
      {
        command: cmd,
        response,
      },
    ]);

    setInput("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (commandHistory.length === 0) return;

      const newIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(historyIndex - 1, 0);

      setHistoryIndex(newIndex);
      setInput(commandHistory[newIndex]);
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (commandHistory.length === 0 || historyIndex === -1) return;

      const newIndex = historyIndex + 1;

      if (newIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }

      setHistoryIndex(newIndex);
      setInput(commandHistory[newIndex]);
    }

    if (event.key === "Tab") {
      event.preventDefault();

      const matches = availableCommands.filter((command) =>
        command.startsWith(input.toLowerCase())
      );

      if (matches.length === 1) {
        setInput(matches[0]);
      }
    }
  };

  return (
    <div
      className="relative z-30 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080c14]/95 shadow-2xl shadow-black/60 backdrop-blur-md"
      onClick={focusInput}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
          <span className="ml-2 font-mono text-xs text-slate-400">
            souhaib@portfolio — bash
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            executeCommand("help");
            focusInput();
          }}
          className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-400 transition hover:border-emerald-400/30 hover:text-emerald-300"
        >
          help
        </button>
      </div>

      {/* Body */}
      <div
        ref={terminalRef}
        className="h-[310px] overflow-y-auto p-5 font-mono text-xs leading-6 sm:h-[340px] sm:text-[13px]"
      >
        {/* Welcome */}
        <div className="mb-5 space-y-1">
          <p className="text-emerald-400">
            Welcome to {portfolio.personal.name}&apos;s interactive terminal.
          </p>
          <p className="text-slate-400">
            Type <span className="text-slate-100">help</span>,{" "}
            <span className="text-slate-100">projects</span>, or{" "}
            <span className="text-slate-100">skills</span> to explore.
          </p>
        </div>

        {/* History */}
        {history.map((item, index) => (
          <div key={index} className="mb-4">
            <div>
              <span className="text-emerald-400">souhaib@portfolio</span>
              <span className="text-slate-500">:~$ </span>
              <span className="text-slate-100">{item.command}</span>
            </div>

            <div className="mt-1.5 space-y-0.5 whitespace-pre-wrap text-slate-400">
              {item.response.map((line, lineIndex) => (
                <p key={lineIndex}>{line || "\u00A0"}</p>
              ))}
            </div>
          </div>
        ))}

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex min-w-0 items-center">
          <span className="shrink-0 text-emerald-400">souhaib@portfolio</span>
          <span className="shrink-0 text-slate-500">:~$ </span>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setHistoryIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            placeholder="type a command..."
            className="ml-1 min-w-0 flex-1 border-none bg-transparent p-0 text-slate-100 placeholder:text-slate-600 outline-none caret-emerald-400"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            tabIndex={0}
            aria-label="Terminal command input"
          />
        </form>
      </div>

      {/* Footer */}
      <div className="border-t border-white/[0.08] bg-white/[0.01] px-4 py-2">
        <div className="flex justify-between font-mono text-[10px] text-slate-500">
          <span>Interactive Shell</span>
          <span>↑ ↓ History · TAB Autocomplete</span>
        </div>
      </div>
    </div>
  );
}
