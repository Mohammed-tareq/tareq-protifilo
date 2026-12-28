import { ArrowUpRight, Download, FolderKanban, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SectionLabel } from "./About";

const socialLinks = [
  { Icon: Github, href: "https://github.com/Mohammed-tareq", label: "GitHub" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/mohammed-t-603177250/", label: "LinkedIn" },
  { Icon: Mail, href: "mailto:mohtareq1999m@gmail.com", label: "Email" },
];

export function Hero() {
  return (
    <section id="home" className="scroll-mt-24 border-b border-border px-4 py-10 sm:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>README.md</SectionLabel>
        <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1.35fr)_minmax(270px,0.8fr)]">
          <div className="min-w-0">
            <p className="mb-3 font-mono text-xs text-syntax-comment"># Professional overview</p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-[3.55rem]">
              Mohammed Tareq
            </h1>
            <p className="mt-3 font-mono text-sm text-syntax-blue sm:text-base">
              Software Engineer <span className="text-muted-foreground">·</span> Backend Engineering
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Backend engineer with three years of professional experience building PHP and Laravel systems and REST APIs. Currently developing the API layer of a multilingual, multi-payment e-commerce platform, with ownership across database design, business logic, integrations and deployment.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
              Focused on maintainable architecture, system design and reliable backend services; works closely with mobile and frontend teams in Agile/Scrum.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/projects" className="inline-flex items-center gap-2 rounded border border-primary bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85">
                <FolderKanban size={16} /> Explore projects <ArrowUpRight size={14} />
              </Link>
              <Link to="/download" className="inline-flex items-center gap-2 rounded border border-border bg-card px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-accent">
                <Download size={16} /> View CV
              </Link>
            </div>
            <div className="mt-7 flex items-center gap-2">
              {socialLinks.map(({ Icon, href, label }) => (
                <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel={label === "Email" ? undefined : "noreferrer"} aria-label={label} className="flex size-9 items-center justify-center rounded border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="ide-panel overflow-hidden font-mono text-xs">
            <div className="flex h-9 items-center gap-2 border-b border-border bg-editor-tab px-3 text-muted-foreground">
              <span className="text-syntax-yellow">{`{ }`}</span>
              <span>profile.json</span>
            </div>
            <div className="grid grid-cols-[2rem_1fr] gap-x-3 px-3 py-4 leading-7">
              <div className="select-none text-right text-muted-foreground/60">1<br />2<br />3<br />4<br />5<br />6</div>
              <div className="min-w-0 overflow-x-auto whitespace-nowrap">
                <p><span className="text-syntax-blue">"role"</span>: <span className="text-syntax-green">"Software Engineer"</span>,</p>
                <p><span className="text-syntax-blue">"focus"</span>: <span className="text-syntax-green">"Backend Engineering"</span>,</p>
                <p><span className="text-syntax-blue">"location"</span>: <span className="text-syntax-green">"Cairo, Egypt"</span>,</p>
                <p><span className="text-syntax-blue">"experience"</span>: <span className="text-syntax-green">"3 years"</span>,</p>
                <p><span className="text-syntax-blue">"current_role"</span>: <span className="text-syntax-green">"Meem Market (FirstSoft)"</span>,</p>
                <p><span className="text-syntax-blue">"since"</span>: <span className="text-syntax-green">"Jan 2026"</span></p>
              </div>
            </div>
            <div className="border-t border-border px-3 py-2 text-[10px] text-muted-foreground">
              Backend Developer <span className="text-syntax-comment">// current role</span>
            </div>
          </div>
        </div>
        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 font-mono text-[10px] text-muted-foreground sm:text-xs">
          <span><span className="text-syntax-green">●</span> Meem Market (FirstSoft)</span>
          <span>Cairo, Egypt</span>
          <span>PHP · Laravel · REST APIs</span>
        </div>
      </div>
    </section>
  );
}
