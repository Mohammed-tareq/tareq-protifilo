import { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, Github } from "lucide-react";
import { SectionLabel } from "./About";

export type Project = {
  id: string;
  title: string;
  year: string;
  category: ("Laravel" | "Full-Stack" | "API")[];
  desc: string;
  features: string[];
  stack: string[];
  repo: string;
  featured?: boolean;
};

const GH = "https://github.com/Mohammed-tareq";

export const projects: Project[] = [
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    year: "2024–Present",
    category: ["Laravel", "Full-Stack", "API"],
    desc: "A multi-language, multi-payment commerce platform supporting physical and service products across web and mobile clients.",
    features: [
      "OTP authentication with email verification and role-based access control",
      "Product variants, multi-image management and hierarchical categories",
      "English/Arabic localisation, RTL and location-based shipping",
      "RabbitMQ notification flow when a coupon is assigned to a user",
    ],
    stack: ["Laravel 12", "PHP 8.2+", "Livewire 3.7", "Alpine.js", "Tailwind CSS 4", "MySQL", "Redis", "RabbitMQ"],
    repo: `${GH}/E-commerce`,
    featured: true,
  },
  {
    id: "pos",
    title: "Laravel POS System",
    year: "2024",
    category: ["Laravel", "Full-Stack"],
    desc: "A point-of-sale system with synchronised inventory, a reactive checkout and sales reporting.",
    features: [
      "Real-time inventory synchronisation and live cart calculations",
      "Automated tax handling and UUID-based SKUs",
      "Two-factor authentication with Laravel Fortify and role-based access",
      "PDF receipts and sales analytics reports",
    ],
    stack: ["Laravel 12", "PHP 8.2+", "Livewire 3", "Filament 4", "Tailwind CSS", "MySQL", "Laravel Fortify", "Vite"],
    repo: `${GH}/laravel-pos`,
  },
  {
    id: "blog",
    title: "Laravel Blog System",
    year: "2023",
    category: ["Laravel", "Full-Stack"],
    desc: "An administrable blog with role-based access, SEO handling, real-time notifications and Redis-backed caching.",
    features: [
      "Role-based admin panel and SEO handling",
      "Pusher notifications and AJAX interactions",
      "Redis caching and remember-me authentication",
    ],
    stack: ["Laravel", "MySQL", "Redis", "Bootstrap", "AJAX", "Pusher"],
    repo: `${GH}/blog`,
  },
  {
    id: "doctor",
    title: "Doctor Appointment Booking · DocCure",
    year: "2024",
    category: ["Laravel", "Full-Stack"],
    desc: "An appointment booking system with separate doctor and patient portals, specialty and location search, and Stripe payments.",
    features: [
      "Separate doctor and patient portals",
      "Search appointments by specialty and location",
      "Stripe integration for appointment payments",
    ],
    stack: ["Laravel", "MySQL", "Stripe"],
    repo: `${GH}/DocCure`,
  },
];

const filters = ["All", "Laravel", "Full-Stack", "API"] as const;

type ProjectFilter = (typeof filters)[number];

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [expanded, setExpanded] = useState<string | null>(null);
  const visible = projects.filter((project) => filter === "All" || project.category.includes(filter));

  return (
    <section id="projects" className="scroll-mt-24 border-b border-border px-4 py-10 sm:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>projects.ts</SectionLabel>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-syntax-comment">// Selected work</p>
            <h2 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">Project portfolio</h2>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`rounded border px-3 py-1.5 font-mono text-[10px] transition-colors ${filter === item ? "border-primary bg-primary/15 text-syntax-blue" : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-2">
          {visible.map((project) => {
            const isExpanded = expanded === project.id;
            return (
              <article key={project.id} className={`min-w-0 overflow-hidden rounded border border-border bg-card ${project.featured ? "lg:col-span-2" : ""}`}>
                <div className="flex items-center justify-between gap-3 border-b border-border bg-editor-tab px-4 py-2 font-mono text-[10px] text-muted-foreground">
                  <span className="truncate">src/projects/{project.id}.md</span>
                  <span className="shrink-0 text-syntax-green">{project.year}</span>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
                      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{project.desc}</p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-1">
                      {project.category.map((category) => <span key={category} className="rounded border border-border px-2 py-1 font-mono text-[9px] text-syntax-blue">{category}</span>)}
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => <span key={item} className="rounded border border-border bg-background px-2 py-1 font-mono text-[10px] text-muted-foreground">{item}</span>)}
                  </div>
                  {isExpanded && (
                    <div className="mt-4 border-t border-border pt-4">
                      <h4 className="font-mono text-[10px] uppercase tracking-wider text-syntax-comment">Key features</h4>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {project.features.map((feature) => <li key={feature} className="flex gap-2 text-xs leading-5 text-muted-foreground"><span className="text-syntax-green">›</span><span>{feature}</span></li>)}
                      </ul>
                    </div>
                  )}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-3">
                    <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-accent">
                      <Github size={14} /> Source code <ExternalLink size={11} />
                    </a>
                    <button type="button" onClick={() => setExpanded(isExpanded ? null : project.id)} aria-expanded={isExpanded} className="ml-auto inline-flex items-center gap-1.5 rounded px-2 py-1.5 font-mono text-[10px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                      {isExpanded ? "Less" : "Details"} {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-5 text-right">
          <a href={`${GH}?tab=repositories`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-xs text-syntax-blue hover:underline">
            Browse all repositories <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
