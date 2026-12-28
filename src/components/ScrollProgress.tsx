import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const page = document.documentElement;
      const available = page.scrollHeight - page.clientHeight;
      setProgress(available > 0 ? (page.scrollTop / available) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div aria-hidden="true" className="fixed left-0 right-0 top-11 z-[60] h-0.5 bg-transparent">
      <div className="h-full bg-primary transition-[width] duration-100" style={{ width: `${progress}%` }} />
    </div>
  );
}
