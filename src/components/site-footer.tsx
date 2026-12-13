import { profile } from "@/data/cv";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-5xl px-6 py-10 font-mono text-xs tracking-[0.06em] text-ink-faint sm:px-10">
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </div>
    </footer>
  );
}
