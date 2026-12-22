import { profile } from "../data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink px-6 pb-10 text-paper/60 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-paper/15 pt-8 font-mono text-xs uppercase tracking-widest md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {profile.name}
        </p>
        <div className="flex items-center gap-6">
          <a href="#top" className="transition-colors hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
