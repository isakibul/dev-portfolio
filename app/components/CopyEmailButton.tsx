"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`copy-chip ${copied ? "is-copied" : ""}`}
      aria-label="Copy email address"
    >
      <i
        className={copied ? "fa-solid fa-check" : "fa-regular fa-copy"}
        aria-hidden="true"
      />
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
