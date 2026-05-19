"use client";

import { useState } from "react";

export function CopyBlock({ text, label = "Copy text" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  return (
    <button
      type="button"
      className="mt-2 inline-flex items-center rounded-md border border-surface-border bg-white px-3 py-1 text-xs font-semibold text-ink shadow-sm transition hover:border-accent/50"
      onClick={() => {
        if (!navigator.clipboard) {
          setState("error");
          return;
        }
        void navigator.clipboard.writeText(text).then(
          () => {
            setState("copied");
            window.setTimeout(() => setState("idle"), 2000);
          },
          () => setState("error")
        );
      }}
    >
      {state === "copied" ? "Copied" : state === "error" ? "Copy blocked" : label}
    </button>
  );
}
