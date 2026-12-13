import { profile } from "@/data/cv";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-10 font-mono text-xs tracking-[0.06em] text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span lang="en">Site built with AI</span>
      </div>
    </footer>
  );
}
