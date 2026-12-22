import { useEffect, useRef, useState, type PointerEvent } from "react";
import { projects, type Category, type Project } from "../data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const filters: ("All" | Category)[] = ["All", "Web app", "API", "Tool", "Academic"];

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="scroll-mt-20 px-6 py-24 md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <SectionHeading
            index="03"
            label="Projects"
            title={
              <>
                Selected <em className="text-accent">work</em>.
              </>
            }
          />

          <Reveal delay={150}>
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {filters.map((f) => {
                const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
                const isOn = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => setFilter(f)}
                    className={`border px-4 py-2 text-sm transition-colors ${
                      isOn ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
                    }`}
                  >
                    {f}
                    <span className={`ml-2 font-mono text-xs ${isOn ? "text-paper/60" : "text-muted"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px border border-line bg-line md:grid-cols-2">
          {visible.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={projects.indexOf(project)}
              onOpen={() => setSelected(project)}
              delay={i * 60}
            />
          ))}
        </div>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

interface CardProps {
  project: Project;
  index: number;
  onOpen: () => void;
  delay: number;
}

function ProjectCard({ project, index, onOpen, delay }: CardProps) {
  const handlePointer = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <article
      onPointerMove={handlePointer}
      className="fade-up group isolate relative flex min-h-[20rem] flex-col overflow-hidden bg-paper p-7 transition-colors duration-500 hover:bg-paper-deep md:p-10"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className="spotlight pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-muted">
        <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <span>
          {project.category} · {project.year}
        </span>
      </div>

      <h3 className="mt-12 font-display text-5xl leading-none md:text-6xl">
        <button
          type="button"
          onClick={onOpen}
          className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {project.title}
        </button>
      </h3>

      <p className="mt-5 max-w-md leading-relaxed text-muted">{project.summary}</p>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-10">
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className="border border-line px-2.5 py-1 font-mono text-[11px]">
              {tech}
            </li>
          ))}
        </ul>
        <span
          className="grid h-11 w-11 shrink-0 place-items-center border border-ink transition-all duration-300 group-hover:-rotate-45 group-hover:bg-accent group-hover:border-accent group-hover:text-paper"
          aria-hidden="true"
        >
          ↗
        </span>
      </div>
    </article>
  );
}

interface DialogProps {
  project: Project | null;
  onClose: () => void;
}

function ProjectDialog({ project, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (project) {
      if (!el.open) el.showModal();
    } else if (el.open) {
      el.close();
    }
  }, [project]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    el.addEventListener("cancel", onCancel);
    return () => el.removeEventListener("cancel", onCancel);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className="m-auto max-h-[90vh] w-[min(40rem,92vw)] overflow-y-auto border border-line bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/50 open:animate-[fadeUp_0.25s_ease-out]"
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {project && (
        <div className="p-8 md:p-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                {project.category} · {project.year}
              </p>
              <h2 className="mt-3 font-display text-4xl leading-none md:text-5xl">{project.title}</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid h-10 w-10 shrink-0 place-items-center border border-line transition-colors hover:border-ink"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <p className="mt-6 text-lg leading-relaxed text-ink/80">{project.summary}</p>

          <ul className="mt-8 space-y-4 text-base leading-relaxed text-muted">
            {project.details.map((d) => (
              <li key={d} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="border border-line px-3 py-1.5 font-mono text-xs">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="bg-ink px-5 py-3 text-sm text-paper transition-colors hover:bg-accent"
              >
                Live site ↗
              </a>
            )}
            {project.source && (
              <a
                href={project.source}
                target="_blank"
                rel="noreferrer"
                className="border border-ink px-5 py-3 text-sm transition-colors hover:bg-ink hover:text-paper"
              >
                Source code ↗
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
