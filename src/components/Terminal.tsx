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
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop =
        terminalRef.current.scrollHeight;
    }
  }, [history]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

 const getSkills = () => {
  const skills = portfolio.skills;

  return [
    "Technical Skills:",
    "",
    `AI / ML        → ${skills.ai
      .map((skill) => `${skill.name} (${skill.level}%)`)
      .join(", ")}`,

    `GenAI          → ${skills.genai
      .map((skill) => `${skill.name} (${skill.level}%)`)
      .join(", ")}`,

    `Computer Vision → ${skills.computerVision
      .map((skill) => `${skill.name} (${skill.level}%)`)
      .join(", ")}`,

    `Web            → ${skills.web
      .map((skill) => `${skill.name} (${skill.level}%)`)
      .join(", ")}`,

    `Backend        → ${skills.backend
      .map((skill) => `${skill.name} (${skill.level}%)`)
      .join(", ")}`,

    `Databases      → ${skills.databases
      .map((skill) => `${skill.name} (${skill.level}%)`)
      .join(", ")}`,

    `Tools          → ${skills.tools
      .map((skill) => `${skill.name} (${skill.level}%)`)
      .join(", ")}`,
  ];
};

  const getProjects = () => {
    return [
      "Featured Projects:",
      "",
      ...portfolio.projects.flatMap((project) => [
        `→ ${project.name}`,
        `  ${project.description}`,
        `  Stack: ${project.technologies.join(" · ")}`,
        `  Status: ${project.status}`,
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
      "┌──────────────────────────────────────┐",
      `│ USER       ${portfolio.personal.name.padEnd(24)}│`,
      `│ ROLE       ${portfolio.personal.role.padEnd(24)}│`,
      `│ LOCATION   ${portfolio.personal.location.padEnd(24)}│`,
      "│ STACK      Python / React / Next.js  │",
      "│ FOCUS      AI / ML / Computer Vision │",
      "│ STATUS     Building...               │",
      "│ SYSTEM     Portfolio v1.0            │",
      "└──────────────────────────────────────┘",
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
      window.open(
        portfolio.social.github,
        "_blank",
        "noopener,noreferrer"
      );
    }

    let response: string[];

    switch (cmd) {
      case "help":
        response = [
          "Available commands:",
          "",
          ...availableCommands
            .filter((command) => command !== "clear")
            .map((command) => `  ${command}`),
          "",
          "Tip: Use ↑ / ↓ for command history.",
          "Tip: Press Tab for autocomplete.",
        ];
        break;

      case "about":
        response = [
          portfolio.personal.name,
          portfolio.personal.role,
          "",
          portfolio.personal.tagline,
        ];
        break;

      case "whoami":
        response = [
          portfolio.personal.name,
          "",
          portfolio.personal.role,
          "Student • Builder • Problem Solver",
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
          "Let's connect.",
          "",
          `LinkedIn → ${portfolio.social.linkedin}`,
          `GitHub   → ${portfolio.social.github}`,
        ];
        break;

      case "neofetch":
        response = getNeofetch();
        break;

      case "date":
        response = [new Date().toString()];
        break;

      case "github":
        response = ["Opening GitHub..."];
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

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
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

      if (commandHistory.length === 0) return;

      if (historyIndex === -1) return;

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
      className="relative z-30 w-full max-w-2xl overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0b] shadow-2xl"
      onClick={focusInput}
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <div className="h-3 w-3 rounded-full bg-red-500/70" />
        <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
        <div className="h-3 w-3 rounded-full bg-green-500/70" />

        <span className="ml-3 font-mono text-xs text-gray-500">
          souhaib@portfolio — bash
        </span>
      </div>

      {/* Body */}
      <div
        ref={terminalRef}
        className="h-[320px] overflow-y-auto p-5 font-mono text-xs leading-6 sm:text-sm"
      >
        {/* Welcome */}
        <div className="mb-5">
          <p className="text-green-400">
            Welcome to {portfolio.personal.name}&apos;s portfolio.
          </p>

          <p className="text-gray-500">
            Type{" "}
            <span className="text-white">help</span>{" "}
            to see available commands.
          </p>
        </div>

        {/* History */}
        {history.map((item, index) => (
          <div key={index} className="mb-5">
            <div>
              <span className="text-green-400">
                souhaib@portfolio
              </span>

              <span className="text-gray-500">
                :~${" "}
              </span>

              <span className="text-white">
                {item.command}
              </span>
            </div>

            <div className="mt-2 space-y-1 text-gray-400">
              {item.response.map((line, lineIndex) => (
                <p key={lineIndex}>{line || "\u00A0"}</p>
              ))}
            </div>
          </div>
        ))}

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex min-w-0 items-center"
        >
          <span className="shrink-0 text-green-400">
            souhaib@portfolio
          </span>

          <span className="shrink-0 text-gray-500">
            :~${" "}
          </span>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setHistoryIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            className="ml-1 min-w-0 flex-1 border-none bg-transparent p-0 text-white outline-none caret-green-400"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            autoFocus
            tabIndex={0}
            aria-label="Terminal command input"
          />

          <span className="ml-1 animate-pulse text-green-400">
            █
          </span>
        </form>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 px-4 py-2">
        <div className="flex justify-between font-mono text-[10px] text-gray-600">
          <span>Interactive Terminal</span>
          <span>↑ ↓ History · TAB Complete</span>
        </div>
      </div>
    </div>
  );
}