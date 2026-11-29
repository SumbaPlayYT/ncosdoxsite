import React from "react";

type SectionHeadProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
};

/**
 * Editorial section opener: a hairline, a mono index on the left
 * and a large left-aligned headline on the right.
 */
export default function SectionHead({ index, label, title, intro, tone = "light" }: SectionHeadProps) {
  const dark = tone === "dark";
  return (
    <div
      className={`grid grid-cols-12 gap-x-6 gap-y-5 border-t pt-6 mb-12 sm:mb-16 ${
        dark ? "border-paper/25" : "border-ink/35"
      }`}
    >
      <div className={`col-span-12 md:col-span-3 label flex items-center gap-2 ${dark ? "text-paper/70" : "text-muted"}`}>
        <span className={dark ? "text-paper" : "text-ink"}>{index}</span>
        <span aria-hidden>/</span>
        <span>{label}</span>
      </div>
      <div className="col-span-12 md:col-span-9 space-y-5">
        <h2 className="text-[2.1rem] leading-[1.02] sm:text-5xl lg:text-[3.6rem]">{title}</h2>
        {intro && (
          <p className={`max-w-2xl text-base sm:text-lg leading-relaxed ${dark ? "text-paper/70" : "text-muted"}`}>
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
