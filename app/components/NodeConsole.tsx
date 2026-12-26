"use client";

import { useState } from "react";
import type { ProjectItem } from "./ProjectsExplorer";
import type { SkillItem } from "./ProtocolTicker";

interface ConsoleLine {
  type: "cmd" | "out" | "accent";
  text: string;
}

const PRESET_COMMANDS = ["whoami", "stack", "deployments", "contact", "status"];

export function NodeConsole({
  skills,
  projects,
}: {
  skills: SkillItem[];
  projects: ProjectItem[];
}) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<ConsoleLine[]>([
    {
      type: "accent",
      text: "SAKIBUL.DEV NODE CONSOLE v2.0 — Type 'help' or click a command below.",
    },
    {
      type: "out",
      text: "STATUS: MAINNET ONLINE | LOCATION: Bogura, Bangladesh (UTC+6) | OPEN FOR ROLES",
    },
  ]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([
        {
          type: "accent",
          text: "Console cleared. Type 'help' or select a quick command.",
        },
      ]);
      return;
    }

    const next: ConsoleLine[] = [{ type: "cmd", text: `$ ${cmd}` }];

    if (cmd === "help") {
      next.push({
        type: "out",
        text: "Available commands: whoami, stack, deployments, status, contact, clear",
      });
    } else if (cmd === "whoami") {
      next.push({
        type: "out",
        text: "Sakibul Islam — Backend-Focused Full-Stack Developer specializing in scalable backend architecture, API design, microservices, and applied AI integration.",
      });
    } else if (cmd === "stack") {
      next.push({
        type: "out",
        text: `Loaded ${skills.length} modules: ${skills.map((s) => s.name).join(" • ")}`,
      });
    } else if (cmd === "deployments" || cmd === "projects") {
      projects.forEach((p, idx) => {
        next.push({
          type: "out",
          text: `[0${idx + 1}] ${p.title} — ${p.subtitle}`,
        });
      });
    } else if (cmd === "status") {
      next.push({
        type: "accent",
        text: "● ONLINE — Available for Backend, Full-Stack, and Applied AI engineering roles.",
      });
    } else if (cmd === "contact") {
      next.push({
        type: "out",
        text: "Email: isakibul108@gmail.com | GitHub: github.com/isakibul | LinkedIn: linkedin.com/in/isakibul",
      });
    } else {
      next.push({
        type: "out",
        text: `Command not found: '${cmd}'. Try 'help', 'whoami', 'stack', 'deployments', or 'contact'.`,
      });
    }

    setHistory((prev) => [...prev.slice(-10), ...next]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  return (
    <div className="console-card">
      <div className="console-topbar">
        <div className="console-dots" aria-hidden="true">
          <span className="dot-red" />
          <span className="dot-amber" />
          <span className="dot-green" />
        </div>
        <span className="console-title">sakibul@mainnet:~</span>
        <span className="console-badge">INTERACTIVE CLI</span>
      </div>

      <div className="console-presets" aria-label="Quick console commands">
        {PRESET_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="console-preset-btn"
            onClick={() => executeCommand(cmd)}
          >
            $ {cmd}
          </button>
        ))}
        <button
          type="button"
          className="console-preset-btn is-muted"
          onClick={() => executeCommand("clear")}
        >
          clear
        </button>
      </div>

      <div
        className="console-output"
        role="log"
        aria-live="polite"
        data-lenis-prevent
      >
        {history.map((line, i) => (
          <div key={i} className={`console-line is-${line.type}`}>
            {line.text}
          </div>
        ))}
      </div>

      <form className="console-input-row" onSubmit={handleSubmit}>
        <span className="console-prompt" aria-hidden="true">
          sakibul@node:~$
        </span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command (e.g. whoami, stack, deployments)..."
          className="console-input"
          aria-label="Node console command input"
        />
        <button type="submit" className="console-run-btn">
          RUN
        </button>
      </form>
    </div>
  );
}
