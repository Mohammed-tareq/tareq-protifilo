import { Code2, Database, Network, ShieldCheck } from "lucide-react";
import portrait from "@/assets/mohammed-tareq-anime.jpg";
import portraitVideo from "@/assets/mohammed-tareq.mp4";

const focusAreas = [
  { Icon: Code2, title: "Backend engineering", description: "Laravel services, REST API design, business logic and separation of delivery concerns." },
  { Icon: Database, title: "Data and performance", description: "Relational schema design, query optimisation, Redis caching and server-side data tables." },
  { Icon: ShieldCheck, title: "Access and integrations", description: "OTP authentication, role-based access, Fortify two-factor authentication and payment providers." },
  { Icon: Network, title: "System design", description: "Structured self-study across architecture, scalability, distributed systems and performance." },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-border px-4 py-10 sm:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>about.ts</SectionLabel>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(240px,0.72fr)_minmax(0,1.28fr)]">
          <figure className="min-w-0">
            <div className="ide-panel overflow-hidden p-1">
              <div className="mb-1 flex items-center justify-between px-2 py-2 font-mono text-[10px] text-muted-foreground">
                <span>assets/mohammed-tareq.mp4</span><span>29 sec</span>
              </div>
              <video
                src={portraitVideo}
                poster={portrait}
                controls
                muted
                playsInline
                preload="none"
                aria-label="Animated portrait of Mohammed Tareq"
                className="aspect-[4/5] w-full rounded-sm bg-background object-cover"
              />
            </div>
            <figcaption className="mt-2 font-mono text-[10px] text-muted-foreground">Personal portrait animation · original video preserved</figcaption>
          </figure>

          <div className="min-w-0">
            <p className="font-mono text-xs text-syntax-comment">// About</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">Engineering reliable backend systems</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              I am a Software Engineer based in Cairo, Egypt, with a B.Sc. in Computer and Software Engineering from Misr University for Science and Technology. My work centers on backend engineering with PHP and Laravel, including database design, API development, payment integrations and production deployment.
            </p>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              In my current role, I build services for an e-commerce platform used by independent web and mobile clients. I structure application code around repository and service layers and coordinate API work with frontend and mobile engineers.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {focusAreas.map(({ Icon, title, description }) => (
                <article key={title} className="rounded border border-border bg-card p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Icon size={15} className="text-syntax-blue" /> {title}
                  </div>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-2 font-mono text-xs">
      <span className="text-muted-foreground">src /</span>
      <span className="text-syntax-blue">{children}</span>
    </div>
  );
}
