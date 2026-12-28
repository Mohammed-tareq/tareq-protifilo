import { Link } from "@tanstack/react-router";
import { GitBranch, Radio } from "lucide-react";

export function Footer() {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 flex h-6 items-center justify-between bg-primary px-2 text-primary-foreground">
      <div className="flex min-w-0 items-center gap-3 font-mono text-[10px]">
        <span className="inline-flex shrink-0 items-center gap-1"><GitBranch size={11} /> main</span>
        <span className="hidden truncate sm:inline">Mohammed Tareq · Software Engineer</span>
      </div>
      <div className="flex shrink-0 items-center gap-3 font-mono text-[10px]">
        <span className="hidden items-center gap-1 sm:inline-flex"><Radio size={11} /> Cairo, Egypt</span>
        <Link to="/" hash="certifications" className="rounded px-1.5 py-0.5 hover:bg-primary-foreground/15">Certs</Link>
        <Link to="/download" className="hidden rounded px-1.5 py-0.5 hover:bg-primary-foreground/15 sm:inline">CV · PDF</Link>
      </div>
    </footer>
  );
}
