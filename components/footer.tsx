import Link from "next/link";

import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="shell flex flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js, Tailwind CSS, and Motion.</p>
        <div className="flex flex-wrap gap-5">
          <Link href={profile.github} target="_blank" rel="noreferrer" className="transition hover:text-white">
            GitHub
          </Link>
          <Link href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-white">
            LinkedIn
          </Link>
          <Link href={`mailto:${profile.email}`} className="transition hover:text-white">
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
