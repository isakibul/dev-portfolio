"use client";

import { useState } from "react";
import { Icon } from "@/app/components/Icon";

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
      <Icon name={copied ? "check" : "copy"} />
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
