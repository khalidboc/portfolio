import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { profile } from "../data";
import Reveal from "./Reveal";

type Field = "name" | "email" | "message";
type FormState = Record<Field, string>;

const emptyForm: FormState = { name: "", email: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormState): Partial<FormState> {
  const errors: Partial<FormState> = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!emailPattern.test(form.email.trim())) errors.email = "Enter a valid email address.";
  if (form.message.trim().length < 20) errors.message = "Tell me a little more (20+ characters).";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  const update = (field: Field) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const subject = encodeURIComponent(`Project enquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass = (field: Field) =>
    `mt-2 w-full border-b bg-transparent py-3 text-lg text-paper outline-none transition-colors placeholder:text-paper/30 focus:border-accent ${
      errors[field] ? "border-accent" : "border-paper/30"
    }`;

  return (
    <section id="contact" className="scroll-mt-20 bg-ink px-6 py-24 text-paper md:px-12 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.18em] text-paper/50">
              <span className="text-accent">05</span>
              <span className="h-px w-10 bg-paper/20" aria-hidden="true" />
              <span>Contact</span>
            </div>
            <h2 className="mt-6 font-display text-5xl leading-[0.95] md:text-7xl">
              Have something <em className="text-accent">to build</em>?
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-paper/70">
              Tell me what you're working on, what's getting in the way and when you need it. I reply to
              every serious enquiry, usually within two working days.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="break-all font-display text-3xl underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent md:text-4xl"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="border border-paper/40 px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors hover:border-paper hover:bg-paper hover:text-ink"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-paper/70 transition-colors hover:text-accent"
                  >
                    {s.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200} className="md:col-span-6 md:col-start-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-8" aria-describedby="form-note">
            <div>
              <label htmlFor="contact-name" className="font-mono text-xs uppercase tracking-widest text-paper/50">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={update("name")}
                className={inputClass("name")}
                placeholder="Your name"
              />
              {errors.name && <p className="mt-2 text-sm text-accent">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="font-mono text-xs uppercase tracking-widest text-paper/50">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={update("email")}
                className={inputClass("email")}
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-2 text-sm text-accent">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="font-mono text-xs uppercase tracking-widest text-paper/50">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={update("message")}
                className={inputClass("message") + " resize-y"}
                placeholder="What are you trying to ship?"
              />
              {errors.message && <p className="mt-2 text-sm text-accent">{errors.message}</p>}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className="bg-accent px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-paper"
              >
                {sent ? "Opening mail…" : "Send message"}
              </button>
              <p id="form-note" className="font-mono text-xs text-paper/40">
                Opens your email client — no account required.
              </p>
            </div>

            {sent && (
              <p className="text-sm text-paper/70">
                If your mail client didn't open, email {profile.email} directly.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
