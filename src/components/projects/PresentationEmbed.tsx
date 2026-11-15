import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, ExternalLink } from "lucide-react";

interface PresentationEmbedProps {
  title: string;
  fileUrl: string;
  downloadName: string;
  previewUrl: string;
  slidesBasePath: string;
  slideCount: number;
}

function resolvePublicUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

export const PresentationEmbed = ({ title, fileUrl, previewUrl, downloadName, slidesBasePath, slideCount }: PresentationEmbedProps) => {
  const [activeSlide, setActiveSlide] = useState(1);
  const [loadedSlide, setLoadedSlide] = useState<number | null>(null);
  const currentSlideUrl = resolvePublicUrl(`${slidesBasePath}/slide-${String(activeSlide).padStart(2, "0")}.jpg`);

  useEffect(() => {
    [activeSlide - 1, activeSlide + 1].filter((slide) => slide >= 1 && slide <= slideCount).forEach((slide) => {
      const image = new Image();
      image.fetchPriority = "low";
      image.src = resolvePublicUrl(`${slidesBasePath}/slide-${String(slide).padStart(2, "0")}.jpg`);
      void image.decode().catch(() => undefined);
    });
  }, [activeSlide, slideCount, slidesBasePath]);

  const moveSlide = (direction: number) => {
    setActiveSlide((current) => ((current - 1 + direction + slideCount) % slideCount) + 1);
  };

  return (
    <div className="glass-card-futuristic group overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 px-4 py-3">
        <h3 className="font-display text-sm font-semibold text-foreground">{title}</h3>
        <div className="flex items-center gap-4 text-xs">
          <a href={resolvePublicUrl(fileUrl)} download={downloadName} className="inline-flex items-center gap-1.5 text-primary hover:underline">
            <Download className="h-3.5 w-3.5" /> Download
          </a>
          <a href={resolvePublicUrl(previewUrl)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
            <ExternalLink className="h-3.5 w-3.5" /> Open viewer
          </a>
        </div>
      </div>
      <div className="relative aspect-video overflow-hidden bg-[#05080b]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.08),transparent_65%)]" />
        <motion.img
          key={currentSlideUrl}
          src={currentSlideUrl}
          alt={`${title}, slide ${activeSlide} of ${slideCount}`}
          onLoad={() => setLoadedSlide(activeSlide)}
          initial={{ opacity: 0.65 }}
          animate={{ opacity: loadedSlide === activeSlide ? 1 : 0.65 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-contain"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-70" />
        <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous slide" className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center border border-white/15 bg-black/65 text-white/80 opacity-70 transition hover:border-primary/60 hover:text-primary group-hover:opacity-100">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => moveSlide(1)} aria-label="Next slide" className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center border border-white/15 bg-black/65 text-white/80 opacity-70 transition hover:border-primary/60 hover:text-primary group-hover:opacity-100">
          <ChevronRight className="h-5 w-5" />
        </button>
        <span className="absolute bottom-3 right-3 border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[11px] tabular-nums text-white/80">
          {String(activeSlide).padStart(2, "0")} / {String(slideCount).padStart(2, "0")}
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border/60 px-4 py-3">
        <span className="font-display text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Slide deck</span>
        <div className="flex items-center gap-1.5" role="group" aria-label="Choose presentation slide">
          {Array.from({ length: slideCount }, (_, index) => (
            <button
              key={index + 1}
              type="button"
              onClick={() => setActiveSlide(index + 1)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index + 1 ? "step" : undefined}
              className={`h-1.5 w-3 transition-colors ${activeSlide === index + 1 ? "bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.8)]" : "bg-border hover:bg-primary/60"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
