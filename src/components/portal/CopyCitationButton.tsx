"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyCitationButtonProps = {
  citationText: string;
};

export function CopyCitationButton({ citationText }: CopyCitationButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? "Citation copied" : "Copy citation"}
      aria-label={copied ? "Citation copied" : `Copy citation: ${citationText}`}
      className="inline-flex items-center gap-1 rounded p-1 text-outline transition-colors hover:bg-navy-soft hover:text-navy"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
