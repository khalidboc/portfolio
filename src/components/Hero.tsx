import { useRef, type CSSProperties, type PointerEvent } from "react";
import { profile } from "../data";
import { useClock } from "../hooks";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const now = useClock();

  const time = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const zone =
    new Intl.DateTimeFormat(undefined, { timeZoneName: "short" })
      .formatToParts(now)
      .find((p) => p.type === "timeZoneName")?.value ?? "";

  // Move the grid spotlight to follow the pointer without re-rendering.
  const handlePointer = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={handlePointer}
      className="relative flex min-h-svh flex-col overflow-hidden px-6 pb-10 pt-28 md:px-12"
    >
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="spotlight pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col">
        <div className="fade-up flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <span>{profile.role}</span>
          <span className="tabular-nums">
            Local time {time} {zone}
          </span>
        </div>

        <h1
          aria-label={profile.name}
          className="mt-auto pt-16 font-display text-[clamp(3.4rem,11.5vw,10.5rem)] leading-[0.9] tracking-[-0.025em]"
        >
          <span className="block overflow-hidden pb-2">
            <span className="hero-line" style={{ "--delay": "120ms" } as CSSProperties} aria-hidden="true">
              Alao Khalid
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span
              className="hero-line italic text-accent"
              style={{ "--delay": "260ms" } as CSSProperties}
              aria-hidden="true"
            >
              Abayomi.
            </span>
          </span>
        </h1>

        <div className="fade-up mt-12 grid gap-10 md:grid-cols-12 md:items-end" style={{ animationDelay: "500ms" }}>
          <p className="max-w-xl text-lg leading-relaxed text-ink/80 md:col-span-6 md:text-xl">
            {profile.tagline}
          </p>

          <div className="flex flex-col gap-4 md:col-span-6 md:items-end">
            <span className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink">
              <span className="relative inline-grid h-2.5 w-2.5 place-items-center text-accent">
                <span className="absolute inset-0 rounded-full bg-accent" />
                <span className="ping absolute inset-0 text-accent" />
              </span>
              {profile.availability}
            </span>
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
              >
                See selected work
              </a>
              <a
                href="#contact"
                className="border border-ink px-6 py-3.5 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                Start a conversation
              </a>
            </div>
          </div>
        </div>

        <a
          href="#about"
          className="mt-14 hidden items-center gap-3 self-start font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-ink md:inline-flex"
        >
          <span className="h-px w-12 bg-ink/40" aria-hidden="true" />
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
