"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!copied && !failed) return;
    const id = setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 1800);
    return () => clearTimeout(id);
  }, [copied, failed]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={`mailto:${email}`} className="font-mono text-[14.5px] text-fg underline-offset-4 hover:underline">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card-2 px-3 py-1 text-[12.5px] font-medium transition-transform active:scale-[0.97]"
      >
        {copied ? <Check weight="bold" className="size-3.5 text-accent-text" /> : <Copy weight="bold" className="size-3.5" />}
        <span aria-live="polite">{copied ? "Copied" : failed ? "Copy failed, select it instead" : "Copy"}</span>
      </button>
    </div>
  );
}
