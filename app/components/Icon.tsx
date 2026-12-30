import type { ReactNode } from "react";

interface IconProps {
  name: string;
  className?: string;
}

function normalizeName(raw: string): string {
  const parts = raw.trim().split(/\s+/);
  const faPart = parts.find(
    (p) =>
      p.startsWith("fa-") &&
      p !== "fa-solid" &&
      p !== "fa-brands" &&
      p !== "fa-regular",
  );
  return faPart ? faPart.slice(3) : raw.trim();
}

const ICONS: Record<string, ReactNode> = {
  "network-wired": (
    <>
      <rect x="9" y="2" width="6" height="5" rx="1" />
      <rect x="2" y="17" width="6" height="5" rx="1" />
      <rect x="16" y="17" width="6" height="5" rx="1" />
      <path d="M12 7v5M5 17v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </>
  ),
  "wand-magic-sparkles": (
    <>
      <path d="m15 4-1 2 2 1-2 1 1 2-2-1-1 2-1-2-2 1 1-2-2-1 2-1-1-2 2 1 1-2 1 2Z" />
      <path d="M3 21 13 11" />
      <path d="M19 14v3M17.5 15.5h3M6 5v2M5 6h2" />
    </>
  ),
  "file-arrow-down": (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M12 11v6m-3-3 3 3 3-3" />
    </>
  ),
  "arrow-up-right-from-square": (
    <>
      <path d="M15 3h6v6M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
  whatsapp: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.78 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.08.12.08.7-.16 1.38Z"
    />
  ),
  microchip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </>
  ),
  "satellite-dish": (
    <>
      <path d="M4 10a7.31 7.31 0 0 0 10 10Z" />
      <path d="m9 15 3-3M17 13a6 6 0 0 0-6-6M21 13A10 10 0 0 0 11 3" />
    </>
  ),
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.38 6.84 9.74.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.72 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
    />
  ),
  "linkedin-in": (
    <path
      fill="currentColor"
      stroke="none"
      d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.1c0-3.04-1.62-4.8-4.24-4.8-1.95 0-2.83 1.08-3.32 1.84V8.5H9.5c.04 1.02 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.47v5.9h3.38v-6.4Z"
    />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  envelope: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 6 10-6" />
    </>
  ),
  "location-dot": (
    <>
      <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </>
  ),
  "arrow-up": <path d="M12 19V5m-6 6 6-6 6 6" />,
  house: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h5v-5h4v5h5V9.5" />
    </>
  ),
  "layer-group": (
    <>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
    </>
  ),
  rocket: (
    <>
      <path d="M12 2c3.5 2 5 5.5 5 10l-2 2H9l-2-2c0-4.5 1.5-8 5-10Z" />
      <path d="M9 14 6 17v3l3-1M15 14l3 3v3l-3-1M10 19h4" />
      <circle cx="12" cy="9" r="1.5" />
    </>
  ),
  terminal: (
    <>
      <path d="m4 17 6-5-6-5M12 19h8" />
    </>
  ),
  bolt: (
    <path
      fill="currentColor"
      stroke="none"
      d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z"
    />
  ),
  xmark: <path d="M18 6 6 18M6 6l12 12" />,
  expand: (
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  ),
  lock: (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  check: <path d="m5 12 5 5L20 7" />,
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </>
  ),
  "shield-halved": (
    <>
      <path d="M12 2 4 5v6c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V5l-8-3Z" />
      <path d="M12 2v20" />
    </>
  ),
  js: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M10 9v6a2 2 0 0 1-2 2H7M17 10.5c-.5-.6-1.2-.8-1.9-.5-.8.3-.9 1.2-.2 1.7l1.3.7c1 .5 1 2-.2 2.4-.9.3-1.8 0-2.3-.7" />
    </>
  ),
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />,
  "node-js": (
    <>
      <path d="M12 2 3.5 7v10L12 22l8.5-5V7L12 2Z" />
      <path d="M9 15V9l6 6V9" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="6" rx="2" />
      <rect x="3" y="14" width="18" height="6" rx="2" />
      <circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" />
      <circle cx="7" cy="17" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  docker: (
    <>
      <path d="M3 13h15a3 3 0 0 1 3-1c0 4-3 7-8.5 7C7 19 3 17 3 13Z" />
      <path d="M6 10h2.5v3H6zM9.5 10H12v3H9.5zM13 10h2.5v3H13zM9.5 6.5H12v3H9.5z" />
    </>
  ),
  wind: (
    <path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5M3 12h15a2.5 2.5 0 1 1-2.5 2.5M3 16h8a2 2 0 1 1-2 2" />
  ),
  react: (
    <>
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35" />
    </>
  ),
  "arrow-right": <path d="M5 12h14m-6-6 6 6-6 6" />,
  "chevron-right": <path d="m9 18 6-6-6-6" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </>
  ),
  moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />,
  leetcode: (
    <path
      fill="currentColor"
      stroke="none"
      d="M16.1 17.06a1.1 1.1 0 0 1 0 1.56l-1.92 1.92a4.64 4.64 0 0 1-6.56 0l-4.16-4.16a4.64 4.64 0 0 1 0-6.56l4.16-4.16 4.74-4.74a1.1 1.1 0 1 1 1.56 1.56L10.3 6.1l3.88 3.88a1.1 1.1 0 1 1-1.56 1.56L8.74 7.66 5.02 11.38a2.44 2.44 0 0 0 0 3.44l4.16 4.16a2.44 2.44 0 0 0 3.44 0l1.92-1.92a1.1 1.1 0 0 1 1.56 0Zm4.8-5.06a1.1 1.1 0 0 1-1.1 1.1h-8.2a1.1 1.1 0 0 1 0-2.2h8.2a1.1 1.1 0 0 1 1.1 1.1Z"
    />
  ),
  briefcase: (
    <>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </>
  ),
  "laptop-code": (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M2 20h20M10 9l-2 2 2 2M14 9l2 2-2 2" />
    </>
  ),
  "graduation-cap": (
    <>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 10v6" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
};

export function Icon({ name, className }: IconProps) {
  const key = normalizeName(name);
  const content = ICONS[key] ?? ICONS.code;

  return (
    <i
      className={className ? `icon-svg ${className}` : "icon-svg"}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        width="1em"
        height="1em"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {content}
      </svg>
    </i>
  );
}
