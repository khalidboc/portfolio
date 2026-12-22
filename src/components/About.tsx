import { profile } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const facts = [
  { term: "Focus", value: profile.focus },
  { term: "Stack", value: profile.stack },
  { term: "Working", value: profile.availability },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line px-6 py-24 md:px-12 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionHeading
            index="01"
            label="About"
            title={
              <>
                Code that is easy
                <br />
                to <em className="text-accent">change</em>.
              </>
            }
          />
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal delay={120}>
            <div className="space-y-6 text-lg leading-relaxed text-ink/85 md:text-xl">
              <p>
                I'm a software developer who likes working across the stack, from a React interface
                down to the database query behind it. Most of my time goes into web applications,
                APIs and the small tools that make teams faster.
              </p>
              <p className="text-muted">
                I care about code that is still pleasant to work with months later: clear boundaries
                between modules, tests where they earn their keep, and documentation written for the
                next person, who is often me.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <dl className="mt-14 divide-y divide-line border-y border-line">
              {facts.map((fact) => (
                <div key={fact.term} className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-mono text-xs uppercase tracking-widest text-muted">{fact.term}</dt>
                  <dd className="text-base">{fact.value}</dd>
                </div>
              ))}
              <div className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-mono text-xs uppercase tracking-widest text-muted">Email</dt>
                <dd className="text-base">
                  <a
                    href={`mailto:${profile.email}`}
                    className="underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
