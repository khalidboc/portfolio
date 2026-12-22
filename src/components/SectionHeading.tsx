import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
}

export default function SectionHeading({ index, label, title }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
        <span className="text-accent">{index}</span>
        <span className="h-px w-10 bg-line" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2 className="mt-6 font-display text-5xl leading-[0.95] tracking-[-0.01em] md:text-7xl">
        {title}
      </h2>
    </Reveal>
  );
}
