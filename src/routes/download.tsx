import { createFileRoute, Link } from "@tanstack/react-router";
import { Copy, Download, ExternalLink, FileText } from "lucide-react";
import { toast } from "sonner";
import cvAsset from "@/assets/mohammed-tareq-cv.pdf.asset.json";
import { SectionLabel } from "@/components/sections/About";

const CV_URL = cvAsset.url;
const CV_FILENAME = "Mohammed_Tareq_CV.pdf";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "CV — Mohammed Tareq, Software Engineer" },
      { name: "description", content: "View and download Mohammed Tareq's two-page Software Engineer CV." },
      { property: "og:title", content: "CV — Mohammed Tareq" },
      { property: "og:description", content: "Software Engineer CV covering backend experience, projects, skills and education." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DownloadPage,
});

function DownloadPage() {
  const copyLink = async () => {
    try {
      const url = new URL(CV_URL, window.location.origin).toString();
      await navigator.clipboard.writeText(url);
      toast.success("CV link copied.");
    } catch {
      toast.error("Copying is not available in this browser.");
    }
  };

  return (
    <div className="px-4 py-8 sm:px-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>resume.pdf</SectionLabel>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-syntax-comment">// Curriculum vitae</p>
            <h1 className="mt-1 text-3xl font-semibold text-foreground sm:text-4xl">Software Engineer CV</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Two-page overview of professional experience, projects, technical skills, education and training.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={copyLink} className="inline-flex items-center gap-2 rounded border border-border bg-card px-3 py-2 text-xs text-foreground transition-colors hover:bg-accent">
              <Copy size={14} /> Copy link
            </button>
            <a href={CV_URL} download={CV_FILENAME} className="inline-flex items-center gap-2 rounded border border-primary bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/85">
              <Download size={14} /> Download PDF
            </a>
            <a href={CV_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded border border-border bg-card px-3 py-2 text-xs text-foreground transition-colors hover:bg-accent">
              <ExternalLink size={14} /> Open separately
            </a>
          </div>
        </div>

        <div className="mb-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded border border-border bg-card px-4 py-3"><span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Experience</span><span className="mt-1 block text-sm text-foreground">3 years · per CV</span></div>
          <div className="rounded border border-border bg-card px-4 py-3"><span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Document</span><span className="mt-1 block text-sm text-foreground">2 pages · PDF</span></div>
          <div className="rounded border border-border bg-card px-4 py-3"><span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Owner</span><span className="mt-1 block text-sm text-foreground">Mohammed Tareq</span></div>
        </div>

        <section className="overflow-hidden rounded border border-border bg-card" aria-label="Online CV viewer">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-editor-tab px-4 py-2 font-mono text-[10px] text-muted-foreground">
            <span className="flex min-w-0 items-center gap-2"><FileText size={13} className="shrink-0 text-syntax-purple" /><span className="truncate">Mohammed_Tareq_CV.pdf</span></span>
            <span className="shrink-0">PDF preview</span>
          </div>
          <iframe title="Mohammed Tareq Software Engineer CV" src={`${CV_URL}#view=FitH`} className="h-[72vh] min-h-[560px] w-full bg-background md:h-[1000px]" />
        </section>
        <Link to="/" hash="home" className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground">
          <span aria-hidden="true">←</span> Back to README.md
        </Link>
      </div>
    </div>
  );
}
