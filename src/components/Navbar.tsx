import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import {
  Braces,
  ChevronDown,
  Code2,
  FileCode2,
  FileJson,
  FileText,
  Files,
  Folder,
  GitBranch,
  GraduationCap,
  Menu,
  Search,
  X,
} from "lucide-react";

const files = [
  { name: "README.md", hash: "home", kind: "md" },
  { name: "about.ts", hash: "about", kind: "ts" },
  { name: "experience.ts", hash: "timeline", kind: "ts" },
  { name: "projects.ts", hash: "projects", kind: "ts" },
  { name: "skills.json", hash: "skills", kind: "json" },
  { name: "architecture.md", hash: "architecture", kind: "md" },
  { name: "education.md", hash: "certifications", kind: "md" },
  { name: "contact.ts", hash: "contact", kind: "ts" },
] as const;

const tabs = [
  { label: "README.md", to: "/", icon: FileText },
  { label: "projects.ts", to: "/projects", icon: Braces },
  { label: "resume.pdf", to: "/download", icon: FileText },
] as const;

const fileColors = {
  md: "text-syntax-blue",
  ts: "text-syntax-yellow",
  json: "text-syntax-green",
} as const;

function Explorer({ onNavigate }: { onNavigate: () => void }) {
  const location = useLocation();

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-sidebar text-sm">
      <div className="flex h-10 items-center justify-between px-4 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        <span>Explorer</span>
        <ChevronDown size={14} aria-hidden="true" />
      </div>
      <div className="border-b border-border px-3 pb-3">
        <p className="mb-2 px-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Pages</p>
        <Link to="/" hash="home" onClick={onNavigate} className="flex items-center gap-2 rounded px-2 py-1.5 text-foreground hover:bg-accent">
          <FileText size={14} className="text-syntax-blue" /> README.md
        </Link>
        <Link to="/projects" onClick={onNavigate} className="flex items-center gap-2 rounded px-2 py-1.5 text-foreground hover:bg-accent">
          <Braces size={14} className="text-syntax-yellow" /> Project archive
        </Link>
        <Link to="/download" onClick={onNavigate} className="flex items-center gap-2 rounded px-2 py-1.5 text-foreground hover:bg-accent">
          <FileText size={14} className="text-syntax-purple" /> Resume PDF
        </Link>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 py-3">
        <div className="mb-2 flex items-center gap-1 px-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <ChevronDown size={13} aria-hidden="true" />
          <Folder size={14} className="text-syntax-yellow" aria-hidden="true" />
          MOHAMMED-TAREQ
        </div>
        <div className="ml-2 border-l border-border pl-2">
          {files.map((file) => {
            const active = location.pathname === "/" && (location.hash === `#${file.hash}` || (!location.hash && file.hash === "home"));
            const Icon = file.kind === "json" ? FileJson : file.kind === "md" ? FileText : FileCode2;
            return (
              <Link
                key={file.name}
                to="/"
                hash={file.hash}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2 rounded px-2 py-1.5 font-mono text-xs transition-colors hover:bg-accent ${active ? "bg-accent text-foreground" : "text-muted-foreground"}`}
              >
                <Icon size={14} className={fileColors[file.kind]} aria-hidden="true" />
                <span className="truncate">{file.name}</span>
              </Link>
            );
          })}
        </div>
        <div className="mt-8 border-t border-border pt-3">
          <Link to="/" hash="certifications" onClick={onNavigate} className="flex items-center gap-2 rounded px-2 py-1.5 font-mono text-xs text-muted-foreground hover:bg-accent hover:text-foreground">
            <GraduationCap size={14} className="text-syntax-green" /> Training &amp; certificates
          </Link>
        </div>
      </div>
      <div className="border-t border-border px-4 py-3 font-mono text-[10px] text-muted-foreground">
        Cairo, Egypt
      </div>
    </div>
  );
}

function ActivityBar({ onNavigate }: { onNavigate: () => void }) {
  const iconClass = "flex h-11 w-full items-center justify-center border-l-2 border-transparent text-muted-foreground transition-colors hover:text-foreground";
  return (
    <nav aria-label="Workspace activity" className="flex w-12 shrink-0 flex-col items-center gap-1 border-r border-border bg-activity py-3">
      <Link to="/" hash="home" aria-label="Open portfolio overview" onClick={onNavigate} className={`${iconClass} border-l-primary text-foreground`}>
        <Files size={21} strokeWidth={1.6} />
      </Link>
      <Link to="/projects" aria-label="Open project archive" onClick={onNavigate} className={iconClass}>
        <Search size={21} strokeWidth={1.6} />
      </Link>
      <Link to="/" hash="timeline" aria-label="Open experience" onClick={onNavigate} className={iconClass}>
        <GitBranch size={21} strokeWidth={1.6} />
      </Link>
      <Link to="/" hash="skills" aria-label="Open skills" onClick={onNavigate} className={iconClass}>
        <Code2 size={21} strokeWidth={1.6} />
      </Link>
    </nav>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex h-11 items-center gap-3 border-b border-border bg-surface px-3 text-xs">
        <Link to="/" hash="home" className="flex shrink-0 items-center gap-2 rounded px-1 py-1 font-semibold text-foreground hover:bg-accent" aria-label="Mohammed Tareq portfolio home">
          <span className="flex size-6 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <Code2 size={15} />
          </span>
          <span className="hidden sm:inline">Mohammed Tareq</span>
        </Link>
        <div className="hidden items-center gap-3 text-muted-foreground md:flex">
          <span>Portfolio</span>
          <span aria-hidden="true">/</span>
          <span>Software Engineer</span>
        </div>
        <div className="mx-auto flex min-w-0 max-w-[420px] flex-1 items-center justify-center gap-2 rounded border border-border bg-background px-3 py-1.5 font-mono text-[10px] text-muted-foreground sm:text-xs">
          <Search size={13} aria-hidden="true" />
          <span className="truncate">mohammed-tareq — workspace</span>
        </div>
        <a href="https://github.com/Mohammed-tareq" target="_blank" rel="noreferrer" className="hidden shrink-0 items-center gap-1.5 rounded px-2 py-1.5 font-mono text-[10px] text-muted-foreground hover:bg-accent hover:text-foreground sm:inline-flex" aria-label="GitHub profile">
          <GitBranch size={14} /> GitHub
        </a>
        <button type="button" className="flex size-8 shrink-0 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Close file explorer" : "Open file explorer"} aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      <aside aria-label="Portfolio file explorer" className="fixed bottom-6 left-0 top-11 z-40 hidden w-[268px] border-r border-border lg:flex">
        <ActivityBar onNavigate={closeMobile} />
        <Explorer onNavigate={closeMobile} />
      </aside>

      {mobileOpen && (
        <>
          <button type="button" aria-label="Close file explorer" className="fixed inset-0 z-40 bg-background/70 lg:hidden" onClick={closeMobile} />
          <aside aria-label="Mobile portfolio file explorer" className="fixed bottom-6 left-0 top-11 z-50 flex w-[min(90vw,320px)] border-r border-border shadow-xl lg:hidden">
            <ActivityBar onNavigate={closeMobile} />
            <Explorer onNavigate={closeMobile} />
          </aside>
        </>
      )}

      <nav aria-label="Open editor tabs" className="fixed left-0 right-0 top-11 z-30 flex h-9 overflow-x-auto border-b border-border bg-editor-tab lg:left-[268px]">
        {tabs.map((tab) => {
          const active = location.pathname === tab.to;
          const Icon = tab.icon;
          return (
            <Link key={tab.label} to={tab.to} className={`flex min-w-max items-center gap-2 border-r border-border border-t-2 px-4 font-mono text-[11px] transition-colors ${active ? "border-t-primary bg-background text-foreground" : "border-t-transparent text-muted-foreground hover:bg-background/70 hover:text-foreground"}`}>
              <Icon size={13} className={tab.label.endsWith(".pdf") ? "text-syntax-purple" : tab.label.endsWith(".ts") ? "text-syntax-yellow" : "text-syntax-blue"} />
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
