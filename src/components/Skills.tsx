import { useId, useRef, useState, type KeyboardEvent } from "react";
import { skillGroups } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const group = skillGroups[activeIndex];

  const focusTab = (index: number) => {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  };

  // Standard tablist keyboard behaviour: arrows move, Home/End jump.
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = skillGroups.length - 1;
    if (e.key === "ArrowRight") focusTab(index === last ? 0 : index + 1);
    else if (e.key === "ArrowLeft") focusTab(index === 0 ? last : index - 1);
    else if (e.key === "Home") focusTab(0);
    else if (e.key === "End") focusTab(last);
  };

  return (
    <section id="skills" className="scroll-mt-20 bg-paper-deep px-6 py-24 md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="02"
          label="Skills"
          title={
            <>
              The tools I <em className="text-accent">reach for</em>.
            </>
          }
        />

        <Reveal delay={150}>
          <div className="mt-16 grid gap-10 md:grid-cols-12">
            <div role="tablist" aria-label="Skill categories" className="flex flex-row flex-wrap gap-2 md:col-span-4 md:flex-col md:gap-0">
              {skillGroups.map((g, i) => {
                const selected = i === activeIndex;
                return (
                  <button
                    key={g.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    id={`${baseId}-tab-${g.id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveIndex(i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className={`group flex items-center justify-between gap-6 border px-5 py-3 text-left font-display text-2xl transition-colors md:border-x-0 md:border-t-0 md:border-b md:px-0 md:py-5 md:text-4xl ${
                      selected
                        ? "border-ink bg-ink text-paper md:border-line md:bg-transparent md:text-ink"
                        : "border-line text-muted hover:text-ink"
                    }`}
                  >
                    <span>{g.label}</span>
                    <span
                      className={`font-mono text-xs transition-transform duration-300 ${
                        selected ? "translate-x-0 text-accent" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              key={group.id}
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${group.id}`}
              className="fade-up md:col-span-7 md:col-start-6"
            >
              <p className="max-w-md text-lg leading-relaxed text-muted">{group.note}</p>
              <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
                {group.items.map((item, i) => (
                  <li
                    key={item}
                    className="group flex items-baseline gap-4 border-b border-line py-4 transition-colors hover:border-accent"
                  >
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
