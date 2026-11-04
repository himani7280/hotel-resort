"use client";

import type { ReactNode } from "react";

/** Wraps a card and feeds the pointer position (--mx/--my) to the gold glow overlay. */
export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_srgb,#c59b4b_18%,transparent),transparent_60%)] before:opacity-0 before:transition-opacity before:duration-400 before:content-[''] hover:before:opacity-100 ${className}`}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
        event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
      }}
    >
      {children}
    </div>
  );
}
