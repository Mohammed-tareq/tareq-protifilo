import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { SectionLabel } from "./About";

const contacts = [
  { Icon: Mail, label: "Email", value: "mohtareq1999m@gmail.com", href: "mailto:mohtareq1999m@gmail.com" },
  { Icon: Phone, label: "Phone", value: "+20 115 141 0813", href: "tel:+201151410813" },
  { Icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/mohammed-t-603177250", href: "https://www.linkedin.com/in/mohammed-t-603177250/" },
  { Icon: Github, label: "GitHub", value: "github.com/Mohammed-tareq", href: "https://github.com/Mohammed-tareq" },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-4 py-10 sm:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>contact.ts</SectionLabel>
        <div className="mb-6">
          <p className="font-mono text-xs text-syntax-comment">// Contact information</p>
          <h2 className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl">Get in touch</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">For professional inquiries, use any of the contact details below.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {contacts.map(({ Icon, label, value, href }) => (
            <a key={label} href={href} target={label === "Email" || label === "Phone" ? undefined : "_blank"} rel={label === "Email" || label === "Phone" ? undefined : "noreferrer"} className="flex min-w-0 items-center gap-3 rounded border border-border bg-card p-4 transition-colors hover:bg-accent">
              <span className="flex size-9 shrink-0 items-center justify-center rounded border border-border bg-background text-syntax-blue"><Icon size={16} /></span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
                <span className="mt-1 block truncate text-sm text-foreground">{value}</span>
              </span>
            </a>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3 rounded border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
          <MapPin size={16} className="shrink-0 text-syntax-blue" /> Cairo, Egypt
        </div>
      </div>
    </section>
  );
}
