import { SectionLabel } from "./About";

const groups = [
  { title: "Languages", values: ["PHP", "JavaScript"] },
  { title: "Backend", values: ["Laravel", "REST API design", "MVC", "OOP"] },
  { title: "Databases and performance", values: ["MySQL", "MongoDB", "Schema design", "Query optimisation", "Redis", "Server-side data tables"] },
  { title: "Authentication and security", values: ["OTP authentication", "Two-factor authentication · Laravel Fortify", "Role-based access control"] },
  { title: "Integrations", values: ["Stripe", "Pusher · real-time notifications"] },
  { title: "Frontend integration", values: ["Livewire", "Filament", "Alpine.js", "Tailwind CSS", "Bootstrap", "HTML", "CSS"] },
  { title: "Workflow", values: ["Git", "GitHub", "Jira", "Agile/Scrum"] },
  { title: "AI-assisted development", values: ["OpenCode", "Claude Code CLI"] },
];

const architectureTopics = [
  { title: "Architecture and design", text: "Design principles, monoliths versus microservices, event-driven architecture, separation of concerns and DDD fundamentals." },
  { title: "Scalability", text: "Vertical and horizontal scaling, load balancing, capacity estimation and traffic estimation." },
  { title: "Distributed systems", text: "Synchronous and asynchronous communication, fault tolerance and eventual consistency." },
  { title: "Messaging and performance", text: "Kafka concepts and hands-on training practice; latency, throughput, tail latency, caching strategies and bottleneck identification." },
];

export function Skills() {
  return (
    <>
      <section id="skills" className="scroll-mt-24 border-b border-border px-4 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>skills.json</SectionLabel>
          <p className="font-mono text-xs text-syntax-comment">// Technical skills from the current CV</p>
          <h2 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">Technical skills</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {groups.map((group) => (
              <article key={group.title} className="rounded border border-border bg-card p-4">
                <h3 className="font-mono text-xs font-medium text-syntax-blue">{group.title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.values.map((value) => (
                    <span key={value} className="rounded border border-border bg-background px-2 py-1 text-xs text-foreground">{value}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 rounded border border-border bg-background px-4 py-3 text-xs leading-5 text-muted-foreground">
            <span className="font-mono text-syntax-yellow">Working knowledge, not production experience:</span> Node.js and Angular.
          </p>
        </div>
      </section>

      <section id="architecture" className="scroll-mt-24 border-b border-border px-4 py-10 sm:px-8 md:py-14">
        <div className="mx-auto max-w-6xl">
          <SectionLabel>architecture.md</SectionLabel>
          <p className="font-mono text-xs text-syntax-comment">// Structured self-study and technical discussion</p>
          <h2 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">System design and architecture</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
            Current study areas are presented as learning topics, not claimed production experience.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {architectureTopics.map((topic) => (
              <article key={topic.title} className="rounded border border-border bg-card p-4">
                <h3 className="font-medium text-foreground">{topic.title}</h3>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{topic.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
