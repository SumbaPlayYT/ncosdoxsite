import React from "react";
import type { Accented } from "@/i18n/ui";

/** Renders [before, accent, after] with the accent word in italic serif. */
export default function AccentText({ parts, className = "" }: { parts: Accented; className?: string }) {
  const [before, accent, after] = parts;
  return (
    <>
      {before}
      <span className={`accent ${className}`.trim()}>{accent}</span>
      {after}
    </>
  );
}
