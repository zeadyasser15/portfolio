import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border-soft py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-ink-500">
          © {new Date().getFullYear()} {profile.fullName}. Built with Next.js.
        </p>
        <p className="font-mono text-xs text-ink-500">{profile.taglineAr}</p>
      </div>
    </footer>
  );
}
