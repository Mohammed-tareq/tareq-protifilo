import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Certifications } from "@/components/sections/Certifications";
import { Timeline } from "@/components/sections/Timeline";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohammed Tareq — Software Engineer" },
      { name: "description", content: "Software Engineer in Cairo, Egypt, focused on backend engineering, Laravel systems, REST APIs and software architecture." },
      { property: "og:title", content: "Mohammed Tareq — Software Engineer" },
      { property: "og:description", content: "Backend engineering, system design and software architecture." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Timeline />
      <Projects />
      <Skills />
      <Certifications />
      <Contact />
    </>
  );
}
