"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/app/components/Icon";
import type { ProjectItem } from "@/app/components/ProjectsExplorer";

interface CommandItem {
  id: string;
  group: "Sections" | "Projects" | "Actions";
  label: string;
  hint: string;
  icon: string;
  href?: string;
  external?: boolean;
  onSelect?: () => void;
}

const EMAIL = "isakibul108@gmail.com";

export function CommandPalette({
  open,
  onClose,
  projects,
}: {
  open: boolean;
  onClose: () => void;
  projects: ProjectItem[];
}) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const items = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      { id: "sec-top", group: "Sections", label: "Overview", hint: "#top", icon: "house", href: "#top" },
      { id: "sec-about", group: "Sections", label: "About & Focus", hint: "#about", icon: "layer-group", href: "#about" },
      { id: "sec-projects", group: "Sections", label: "Selected Projects", hint: "#projects", icon: "rocket", href: "#projects" },
      { id: "sec-stack", group: "Sections", label: "Tech Stack", hint: "#stack", icon: "microchip", href: "#stack" },
      { id: "sec-console", group: "Sections", label: "Interactive Console", hint: "#console", icon: "terminal", href: "#console" },
      { id: "sec-contact", group: "Sections", label: "Get in Touch", hint: "#contact", icon: "envelope", href: "#contact" },
    ];

    const projectItems: CommandItem[] = projects.map((p) => {
      const liveOrRepo =
        p.actions.find((a) => a.label === "Live Demo" && a.href) ??
        p.actions.find((a) => a.href);
      return {
        id: `proj-${p.title}`,
        group: "Projects",
        label: p.title,
        hint: liveOrRepo ? liveOrRepo.label : "Project",
        icon: "code",
        href: liveOrRepo?.href ?? "#projects",
        external: Boolean(liveOrRepo?.href),
      };
    });

    const actions: CommandItem[] = [
      {
        id: "act-whatsapp",
        group: "Actions",
        label: "Message on WhatsApp",
        hint: "WhatsApp",
        icon: "whatsapp",
        href: "https://wa.me/8801780775100",
        external: true,
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "View Resume (PDF)",
        hint: "Google Drive",
        icon: "file-arrow-down",
        href: "https://drive.google.com/drive/folders/1gCXCl1-Htps8BKLS_biQW45tDT1CYQzI?usp=sharing",
        external: true,
      },
      {
        id: "act-email",
        group: "Actions",
        label: copied ? "Email Copied!" : `Copy Email (${EMAIL})`,
        hint: copied ? "Copied" : "Clipboard",
        icon: copied ? "check" : "copy",
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          } catch {
            // Clipboard unavailable
          }
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub",
        hint: "@isakibul",
        icon: "github",
        href: "https://github.com/isakibul",
        external: true,
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        hint: "in/isakibul",
        icon: "linkedin-in",
        href: "https://www.linkedin.com/in/isakibul/",
        external: true,
      },
    ];

    return [...base, ...projectItems, ...actions];
  }, [projects, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  if (!open) return null;

  const groups: CommandItem["group"][] = ["Sections", "Projects", "Actions"];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      onClick={onClose}
    >
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-row">
          <Icon name="search" className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, or actions..."
            className="cmd-input"
          />
          <button
            type="button"
            className="cmd-esc"
            onClick={onClose}
            aria-label="Close search"
          >
            ESC
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matches for &ldquo;{query}&rdquo;</div>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((i) => i.group === group);
              if (groupItems.length === 0) return null;
              return (
                <div key={group} className="cmd-group">
                  <div className="cmd-group-label">{group}</div>
                  {groupItems.map((item) =>
                    item.href ? (
                      <a
                        key={item.id}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="cmd-item"
                        onClick={onClose}
                      >
                        <span className="cmd-item-left">
                          <Icon name={item.icon} />
                          <span>{item.label}</span>
                        </span>
                        <span className="cmd-item-hint">{item.hint}</span>
                      </a>
                    ) : (
                      <button
                        key={item.id}
                        type="button"
                        className="cmd-item"
                        onClick={item.onSelect}
                      >
                        <span className="cmd-item-left">
                          <Icon name={item.icon} />
                          <span>{item.label}</span>
                        </span>
                        <span className="cmd-item-hint">{item.hint}</span>
                      </button>
                    ),
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
