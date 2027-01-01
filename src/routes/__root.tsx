import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-3xl items-center px-5 py-12 sm:px-10">
      <div className="ide-panel w-full overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border bg-editor-tab px-4 py-2 font-mono text-xs text-muted-foreground">
          <FileQuestion size={14} className="text-syntax-yellow" /> 404.tsx
        </div>
        <div className="grid grid-cols-[2.5rem_1fr] gap-4 p-6 sm:p-10">
          <div className="select-none text-right font-mono text-xs leading-7 text-muted-foreground/70">01<br />02<br />03<br />04</div>
          <div className="font-mono text-sm leading-7">
            <p><span className="text-syntax-purple">const</span> <span className="text-syntax-blue">error</span> = <span className="text-syntax-yellow">404</span>;</p>
            <h1 className="my-5 font-display text-3xl font-semibold text-foreground sm:text-4xl">This page could not be found.</h1>
            <p className="text-muted-foreground">The requested path does not match a page in this portfolio.</p>
            <Link to="/" className="mt-7 inline-flex items-center gap-2 rounded border border-border px-3 py-2 text-xs text-foreground transition-colors hover:bg-accent">
              <ArrowLeft size={14} /> Return to README.md
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Mohammed Tareq — Software Engineer" },
      { name: "description", content: "Software Engineer in Cairo, Egypt, focused on backend engineering, Laravel systems, REST APIs and software architecture." },
      { name: "author", content: "Mohammed Tareq" },
      { property: "og:title", content: "Mohammed Tareq — Software Engineer" },
      { property: "og:description", content: "Backend engineering, system design and software architecture." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="min-h-screen pb-10 pt-20 lg:ml-[268px]">
        <Outlet />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-right" />
    </>
  );
}
