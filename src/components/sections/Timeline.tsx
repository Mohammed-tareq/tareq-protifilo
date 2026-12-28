import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import { SectionLabel } from "./About";

const responsibilities = [
  "Build the API layer of a multilingual, multi-payment e-commerce platform in Laravel and PHP, serving web and mobile clients.",
  "Structure backend code around repository and service layers, keeping business logic separate from controllers and delivery concerns.",
  "Use Redis caching and server-side data tables to reduce repeated query load on listing and admin screens.",
  "Integrate external payment providers, coordinate work with mobile and frontend engineers in Jira, and own application deployment through cPanel.",
  "Contribute PHP code to internal systems on a fully remote team.",
];

export function Timeline() {
  return (
    <section id="timeline" className="scroll-mt-24 border-b border-border px-4 py-10 sm:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>experience.ts</SectionLabel>
        <div className="mb-6 flex items-start gap-3">
          <BriefcaseBusiness size={19} className="mt-1 shrink-0 text-syntax-blue" />
          <div>
            <p className="font-mono text-xs text-syntax-comment">// Professional experience</p>
            <h2 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">Backend Developer</h2>
          </div>
        </div>

        <article className="ide-panel overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-editor-tab px-4 py-3">
            <div>
              <h3 className="font-medium text-foreground">Meem Market <span className="text-muted-foreground">(FirstSoft)</span></h3>
              <p className="mt-1 font-mono text-xs text-muted-foreground">Software house and in-house development</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded border border-border bg-background px-2.5 py-1 font-mono text-[10px] text-syntax-green">
              <CalendarDays size={12} /> Jan 2026 – Present
            </span>
          </div>
          <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_220px]">
            <ul className="space-y-3">
              {responsibilities.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <span className="mt-0.5 font-mono text-syntax-blue">›</span><span>{item}</span>
                </li>
              ))}
            </ul>
            <aside className="border-t border-border pt-4 font-mono text-xs text-muted-foreground lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
              <p className="mb-3 flex items-center gap-2 text-foreground"><MapPin size={13} className="text-syntax-blue" /> Cairo, Egypt</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Core work</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["PHP", "Laravel", "REST APIs", "Redis", "MySQL", "Jira", "cPanel"].map((tag) => (
                  <span key={tag} className="rounded border border-border bg-background px-2 py-1 text-[10px] text-foreground">{tag}</span>
                ))}
              </div>
              <p className="mt-5 border-t border-border pt-4 leading-5">Three years of professional experience, as stated in the current CV.</p>
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}
