"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconCheck, IconShare } from "@tabler/icons-react";

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand below when Clipboard API is blocked.
    }
  }

  if (typeof document === "undefined") return false;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export default function ShareButton({
  slug,
  title,
  variant = "light",
}: {
  slug: string;
  title: string;
  variant?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();

    const url = `${window.location.origin}/articles/${slug}`;
    const ok = await copyText(url);
    if (!ok) return;

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2400);
  }

  const styles =
    variant === "dark"
      ? "border-white/25 bg-white/5 text-[#e9f2fc] hover:border-[#00c8e7] hover:text-white"
      : "border-[#d5dee8] bg-white text-[#52657d] hover:border-[#168cf4] hover:text-[#111b33]";

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy link to ${title}`}
        className={`inline-flex items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-[12px] font-medium transition-colors ${styles}`}
      >
        {copied ? (
          <IconCheck size={14} stroke={1.8} className="text-[#00aeca]" aria-hidden="true" />
        ) : (
          <IconShare size={14} stroke={1.7} aria-hidden="true" />
        )}
        <span>{copied ? "URL copied" : "Share"}</span>
      </button>

      {copied &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-[10000] flex -translate-x-1/2 items-center gap-2 rounded-[6px] border border-[#00c8e7]/40 bg-[#080e20] px-4 py-2.5 text-[13px] font-medium text-[#f3f7fc] shadow-[0_14px_34px_rgba(8,14,32,0.35)]"
          >
            <IconCheck size={16} stroke={2} className="text-[#00c8e7]" aria-hidden="true" />
            <span>URL copied</span>
          </div>,
          document.body
        )}
    </>
  );
}
