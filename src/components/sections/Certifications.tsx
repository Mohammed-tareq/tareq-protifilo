import { motion } from "framer-motion";
import { Award, ExternalLink, Calendar, Clock, GraduationCap } from "lucide-react";
import { SectionLabel } from "./About";

type Cert = {
  id: string;
  title: string;
  instructor: string;
  date: string;
  hours: string;
  url: string;
  category: "Laravel" | "Backend" | "Frontend" | "Data" | "Architecture";
};

const certs: Cert[] = [
  { id: "UC-ed374002-cf69-49b2-9901-4f6bcdcd7bc2", title: "Mastering Laravel Multi-Tenancy: Single & Multi-Databases", instructor: "Mahmoud Anwar", date: "Mar 23, 2026", hours: "7.5h", url: "https://ude.my/UC-ed374002-cf69-49b2-9901-4f6bcdcd7bc2", category: "Laravel" },
  { id: "UC-166111a3-625b-4812-8394-78a6922feeb5", title: "Laravel Queues in Practice: Jobs, Batching & Workers", instructor: "Mahmoud Anwar", date: "Mar 28, 2026", hours: "8h", url: "https://ude.my/UC-166111a3-625b-4812-8394-78a6922feeb5", category: "Laravel" },
  { id: "UC-516a350b-4f9a-4623-9c64-742c27d1ca86", title: "Laravel Real-time Guide: Pusher, Websockets, Echo and More!", instructor: "Mahmoud Anwar", date: "Dec 30, 2025", hours: "6.5h", url: "https://ude.my/UC-516a350b-4f9a-4623-9c64-742c27d1ca86", category: "Laravel" },
  { id: "UC-0033c567-c44f-45bd-9df6-44d5f22880b8", title: "Mastering Laravel Eloquent ORM: Novice to Expert Guide", instructor: "Mahmoud Anwar", date: "Nov 23, 2025", hours: "19.5h", url: "https://ude.my/UC-0033c567-c44f-45bd-9df6-44d5f22880b8", category: "Laravel" },
  { id: "UC-5e5bf177-3223-409f-b849-87fac1885bae", title: "Laravel Socialite — The Complete Guide (Arabic)", instructor: "Mahmoud Anwar", date: "Nov 23, 2025", hours: "1.5h", url: "https://ude.my/UC-5e5bf177-3223-409f-b849-87fac1885bae", category: "Laravel" },
  { id: "UC-efe21159-ebaf-46db-987f-cb5bbc6608eb", title: "The Complete Guide to OOP & SOLID Principles in TS (Arabic)", instructor: "Muhammad Naga (Codeawy)", date: "Nov 10, 2025", hours: "9h", url: "https://ude.my/UC-efe21159-ebaf-46db-987f-cb5bbc6608eb", category: "Architecture" },
  { id: "UC-a785bc90-a301-43ce-9a65-bdd905d3bc65", title: "Python for Data Science and Machine Learning", instructor: "Hassan Fulaih", date: "Sept 17, 2024", hours: "17.5h", url: "https://ude.my/UC-a785bc90-a301-43ce-9a65-bdd905d3bc65", category: "Data" },
  { id: "UC-db47fb29-2e3e-400f-9883-24a4519d1cc2", title: "The C++ Learning Guide", instructor: "Hassan Fulaih", date: "Sept 17, 2024", hours: "10h", url: "https://ude.my/UC-db47fb29-2e3e-400f-9883-24a4519d1cc2", category: "Backend" },
  { id: "UC-bc4d1143-5819-447b-bf8a-0470e2504050", title: "The PHP 8 Learning Guide", instructor: "Hassan Fulaih", date: "Sept 16, 2024", hours: "7h", url: "https://ude.my/UC-bc4d1143-5819-447b-bf8a-0470e2504050", category: "Backend" },
  { id: "UC-dadc6fa7-4c75-42d9-8c05-6630e900dd1c", title: "The Web Front End Learning Guide", instructor: "Hassan Fulaih", date: "Aug 31, 2024", hours: "10h", url: "https://ude.my/UC-dadc6fa7-4c75-42d9-8c05-6630e900dd1c", category: "Frontend" },
];

const categoryClass: Record<Cert["category"], string> = {
  Laravel: "text-syntax-blue",
  Backend: "text-syntax-green",
  Frontend: "text-syntax-yellow",
  Data: "text-syntax-green",
  Architecture: "text-syntax-purple",
};

const training = [
  { name: "Full-Stack PHP Laravel Development", organization: "Information Technology Institute (ITI)", year: "2025" },
  { name: "Full Stack Diploma · 200 hours", organization: "WE Telecom", year: "2024" },
  { name: "Front-End Development · Modern PHP 8", organization: "Udemy", year: "2023" },
];

export function Certifications() {
  const totalHours = certs.reduce((sum, cert) => sum + Number.parseFloat(cert.hours), 0);

  return (
    <section id="certifications" className="scroll-mt-24 border-b border-border px-4 py-10 sm:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>education.md</SectionLabel>
        <p className="font-mono text-xs text-syntax-comment">// Education and continuing learning</p>
        <h2 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">Education &amp; certificates</h2>

        <div className="mt-5 grid gap-3 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <article className="rounded border border-border bg-card p-4">
            <div className="flex items-start gap-3">
              <GraduationCap size={18} className="mt-0.5 text-syntax-blue" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">B.Sc. · 2023</p>
                <h3 className="mt-1 font-medium text-foreground">Computer and Software Engineering</h3>
                <p className="mt-1 text-xs text-muted-foreground">Misr University for Science and Technology (MUST)</p>
              </div>
            </div>
          </article>
          <article className="rounded border border-border bg-card p-4">
            <h3 className="font-mono text-xs text-syntax-blue">Training</h3>
            <ul className="mt-3 space-y-3">
              {training.map((item) => (
                <li key={item.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 text-xs">
                  <span className="min-w-0"><span className="block text-foreground">{item.name}</span><span className="mt-1 block text-muted-foreground">{item.organization}</span></span>
                  <span className="font-mono text-muted-foreground">{item.year}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs text-syntax-comment">// Previously supplied certificate records</p>
            <h3 className="mt-1 text-lg font-medium text-foreground">Verified Udemy certificates</h3>
          </div>
          <p className="font-mono text-[10px] text-muted-foreground">{certs.length} certificates · {totalHours} training hours</p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {certs.map((cert, index) => (
            <motion.a key={cert.id} href={cert.url} target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.25, delay: Math.min(index * 0.025, 0.15) }} className="group rounded border border-border bg-card p-4 transition-colors hover:bg-accent">
              <div className="flex items-start gap-3">
                <Award size={16} className={`mt-0.5 shrink-0 ${categoryClass[cert.category]}`} />
                <div className="min-w-0 flex-1">
                  <span className={`font-mono text-[9px] uppercase tracking-wider ${categoryClass[cert.category]}`}>{cert.category}</span>
                  <h4 className="mt-1 text-sm font-medium leading-5 text-foreground">{cert.title}</h4>
                  <p className="mt-1 text-[10px] text-muted-foreground">{cert.instructor}</p>
                </div>
                <ExternalLink size={12} className="shrink-0 text-muted-foreground transition-colors group-hover:text-syntax-blue" />
              </div>
              <div className="mt-3 flex gap-4 border-t border-border pt-2 font-mono text-[9px] text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Calendar size={10} /> {cert.date}</span>
                <span className="inline-flex items-center gap-1"><Clock size={10} /> {cert.hours}</span>
              </div>
            </motion.a>
          ))}
        </div>
        <p className="mt-4 font-mono text-[10px] text-muted-foreground">Issued by Udemy · Select a certificate to open its verification page.</p>
      </div>
    </section>
  );
}
