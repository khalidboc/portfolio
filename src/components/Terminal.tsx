import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { profile, projects, skillGroups } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Line = { kind: "in" | "out" | "err" | "dim"; text: string };

const PROMPT = "visitor@alao-khalid ~ %";
const quickCommands = ["whoami", "skills", "projects", "contact", "help"];

const intro: Line[] = [
  { kind: "dim", text: "portfolio shell v1.0. Type 'help' to see what you can run." },
];

function runCommand(raw: string): Line[] | "clear" {
  const [cmd = "", ...args] = raw.trim().toLowerCase().split(/\s+/);

  switch (cmd) {
    case "":
      return [];
    case "help":
      return [
        { kind: "out", text: "Available commands:" },
        { kind: "out", text: "  whoami     a short introduction" },
        { kind: "out", text: "  skills     the tools I work with" },
        { kind: "out", text: "  projects   a list of recent work" },
        { kind: "out", text: "  contact    how to reach me" },
        { kind: "out", text: "  date       the current date and time" },
        { kind: "out", text: "  clear      clear the screen" },
      ];
    case "whoami":
      return [
        { kind: "out", text: profile.name },
        { kind: "out", text: profile.role },
        { kind: "dim", text: profile.focus },
      ];
    case "skills":
      return skillGroups.flatMap((g) => [
        { kind: "dim" as const, text: `${g.label.toLowerCase()}:` },
        { kind: "out" as const, text: `  ${g.items.join(", ")}` },
      ]);
    case "projects":
      return projects.map((p, i) => ({
        kind: "out" as const,
        text: `  ${String(i + 1).padStart(2, "0")}  ${p.title.padEnd(22)} ${p.category.padEnd(10)} ${p.year}`,
      }));
    case "contact":
      return [
        { kind: "out", text: `email     ${profile.email}` },
        ...profile.socials.map((s) => ({ kind: "out" as const, text: `${s.label.toLowerCase().padEnd(9)} ${s.href}` })),
      ];
    case "date":
      return [{ kind: "out", text: new Date().toString() }];
    case "sudo":
      return args.join(" ") === "hire me"
        ? [{ kind: "out", text: `Permission granted. Send the brief to ${profile.email}` }]
        : [{ kind: "err", text: "sudo: permission denied" }];
    case "clear":
      return "clear";
    default:
      return [{ kind: "err", text: `command not found: ${cmd}. Type 'help' for a list.` }];
  }
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(intro);
  const [value, setValue] = useState("");
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const history = useRef<string[]>([]);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (trimmed) history.current.push(trimmed);
    setHistoryIndex(null);
    setValue("");

    const result = runCommand(trimmed);
    if (result === "clear") {
      setLines([]);
      return;
    }
    setLines((prev) => [...prev, { kind: "in", text: trimmed }, ...result]);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    execute(value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const past = history.current;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (past.length === 0) return;
      const next = historyIndex === null ? past.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setValue(past[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === null) return;
      const next = historyIndex + 1;
      if (next >= past.length) {
        setHistoryIndex(null);
        setValue("");
      } else {
        setHistoryIndex(next);
        setValue(past[next] ?? "");
      }
    }
  };

  return (
    <section id="terminal" className="scroll-mt-20 border-t border-line bg-ink px-6 py-24 text-paper md:px-12 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="04"
          label="Terminal"
          title={
            <>
              Talk to the <em className="text-accent">machine</em>.
            </>
          }
        />

        <Reveal delay={150}>
          <div className="mt-12 overflow-hidden rounded-lg border border-paper/15 bg-[#0e0e0c] font-mono text-sm shadow-2xl">
            <div className="flex items-center gap-2 border-b border-paper/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" aria-hidden="true" />
              <span className="ml-3 text-xs text-paper/40">portfolio — bash</span>
            </div>

            <div
              ref={outputRef}
              className="max-h-[22rem] overflow-y-auto px-4 py-4"
              onClick={() => inputRef.current?.focus()}
            >
              {lines.map((line, i) => (
                <div key={i} className="leading-relaxed">
                  {line.kind === "in" ? (
                    <p>
                      <span className="text-accent">{PROMPT}</span>{" "}
                      <span className="text-paper">{line.text}</span>
                    </p>
                  ) : (
                    <p
                      className={
                        line.kind === "err"
                          ? "text-red-400"
                          : line.kind === "dim"
                            ? "text-paper/40"
                            : "text-paper/90"
                      }
                    >
                      {line.text}
                    </p>
                  )}
                </div>
              ))}

              <form onSubmit={handleSubmit} className="mt-1 flex items-center gap-2">
                <span className="text-accent">{PROMPT}</span>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-paper caret-accent outline-none placeholder:text-paper/30"
                  placeholder="type a command"
                  autoComplete="off"
                  spellCheck={false}
                />
              </form>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-paper/10 px-4 py-3">
              {quickCommands.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => execute(cmd)}
                  className="rounded border border-paper/15 px-2.5 py-1 text-xs text-paper/60 transition-colors hover:border-accent hover:text-accent"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
