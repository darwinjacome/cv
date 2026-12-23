import { profile } from "@/data/cv";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-10 font-mono text-xs tracking-[0.06em] text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span
          lang="en"
          className="inline-flex self-start items-center gap-2.5 rounded-full border border-accent/20 bg-linear-to-r from-surface to-accent-soft py-1.5 pr-2 pl-2.5 font-sans text-xs font-medium tracking-normal text-ink-soft shadow-sm"
        >
          <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="m10 3 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
              <path d="m18 14 1 3 3 1-3 1-1 3-1-3-3-1 3-1zM19 2v4m-2-2h4" />
            </svg>
          </span>
          <span>
            Site built with <span className="font-semibold text-accent">AI</span>
          </span>
          <span aria-hidden="true" className="ml-0.5 h-1.5 w-1.5 rounded-full bg-accent/60" />
        </span>
      </div>
    </footer>
  );
}
