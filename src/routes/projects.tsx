import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, ExternalLink, Github, Layers3 } from "lucide-react";
import { projects, type Project } from "@/components/sections/Projects";
import { SectionLabel } from "@/components/sections/About";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Mohammed Tareq, Software Engineer" },
      { name: "description", content: "Selected backend and full-stack projects by Mohammed Tareq, with project details, technologies and source repositories." },
      { property: "og:title", content: "Projects — Mohammed Tareq" },
      { property: "og:description", content: "Laravel applications, APIs, e-commerce and business systems." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [year, setYear] = useState("All");
  const [tech, setTech] = useState("All");
  const allYears = ["All", ...Array.from(new Set(projects.map((project) => project.year)))];
  const allTech = ["All", ...Array.from(new Set(projects.flatMap((project) => project.stack)))].slice(0, 12);
  const filtered = projects.filter((project) => (year === "All" || project.year === year) && (tech === "All" || project.stack.includes(tech)));

  return (
    <div className="px-4 py-8 sm:px-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>projects.ts</SectionLabel>
        <div className="mb-7">
          <p className="font-mono text-xs text-syntax-comment">// Repository overview</p>
          <h1 className="mt-1 text-3xl font-semibold text-foreground sm:text-4xl">Selected projects</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">A closer look at backend and full-stack work, the features described in the CV, and the corresponding source repositories.</p>
        </div>

        <div className="mb-5 grid gap-4 rounded border border-border bg-card p-4 lg:grid-cols-2">
          <FilterRow label="Year" Icon={CalendarDays} options={allYears} value={year} onChange={setYear} />
          <FilterRow label="Technology" Icon={Layers3} options={allTech} value={tech} onChange={setTech} />
        </div>

        <div className="space-y-3">
          {filtered.map((project) => <DetailCard key={project.id} project={project} />)}
          {filtered.length === 0 && <p className="rounded border border-border bg-card px-4 py-10 text-center font-mono text-xs text-muted-foreground">No projects match these filters.</p>}
        </div>
      </div>
    </div>
  );
}

function FilterRow({ label, Icon, options, value, onChange }: { label: string; Icon: React.ComponentType<{ size?: number }>; options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <div className="min-w-0">
      <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"><Icon size={13} /> {label}</div>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button key={option} type="button" onClick={() => onChange(option)} aria-pressed={value === option} className={`rounded border px-2.5 py-1.5 font-mono text-[10px] transition-colors ${value === option ? "border-primary bg-primary/15 text-syntax-blue" : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"}`}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function DetailCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-editor-tab px-4 py-2 font-mono text-[10px] text-muted-foreground">
        <span className="truncate">src/projects/{project.id}.md</span><span className="text-syntax-green">{project.year}</span>
      </div>
      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold text-foreground">{project.title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.desc}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.category.map((category) => <span key={category} className="rounded border border-border px-2 py-1 font-mono text-[9px] text-syntax-blue">{category}</span>)}
          </div>
          <a href={project.repo} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded border border-border px-3 py-2 text-xs text-foreground transition-colors hover:bg-accent">
            <Github size={14} /> Source repository <ExternalLink size={11} />
          </a>
        </div>
        <div className="min-w-0 border-t border-border pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
          <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Features</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {project.features.map((feature) => <li key={feature} className="flex gap-2 text-xs leading-5 text-muted-foreground"><span className="text-syntax-green">›</span><span>{feature}</span></li>)}
          </ul>
          <h3 className="mt-5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Technology</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.stack.map((item) => <span key={item} className="rounded border border-border bg-background px-2 py-1 font-mono text-[10px] text-foreground">{item}</span>)}
          </div>
        </div>
      </div>
    </article>
  );
}
