import { profile } from "@/data/cv";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-10 font-mono text-xs tracking-[0.06em] text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <div className="flex gap-6">
          <a
            href={`mailto:${profile.email}`}
            className="text-ink-soft transition-colors hover:text-accent"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-soft transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
