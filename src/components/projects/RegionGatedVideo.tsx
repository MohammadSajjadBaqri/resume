import { useEffect, useState } from "react";
import { Play, RotateCw } from "lucide-react";
import { detectVisitorLocation } from "@/lib/visitor-location";

interface RegionGatedVideoProps {
  title: string;
  videoId: string;
}

type Availability = "checking" | "available" | "restricted" | "unknown";

export const RegionGatedVideo = ({ title, videoId }: RegionGatedVideoProps) => {
  const [availability, setAvailability] = useState<Availability>("checking");
  const [started, setStarted] = useState(false);

  const checkLocation = async () => {
    setAvailability("checking");
    const location = await detectVisitorLocation();
    setAvailability(location ? (location.countryCode === "IN" ? "restricted" : "available") : "unknown");
  };

  useEffect(() => {
    let active = true;
    void detectVisitorLocation().then((location) => {
      if (active) setAvailability(location ? (location.countryCode === "IN" ? "restricted" : "available") : "unknown");
    });
    return () => { active = false; };
  }, []);

  return (
    <section className="border-t border-border/50 py-14">
      <div className="container mx-auto max-w-5xl px-4">
        <p className="mb-2 font-display text-xs text-primary">PROJECT FILM</p>
        <h2 className="mb-6 font-display text-2xl font-semibold text-foreground">{title}</h2>
        <div className="overflow-hidden border border-primary/25 bg-black shadow-[0_0_40px_hsl(var(--primary)/0.08)]">
          <div className="flex aspect-video items-center justify-center">
            {availability === "checking" ? (
              <p className="text-sm text-white/70">Checking video availability…</p>
            ) : availability === "restricted" ? (
              <p className="text-sm text-white/70">This video is unavailable in your region.</p>
            ) : availability === "unknown" ? (
              <div className="flex flex-col items-center gap-3 p-6 text-center">
                <p className="text-sm text-white/70">Video availability could not be verified.</p>
                <button type="button" onClick={() => void checkLocation()} className="inline-flex items-center gap-2 text-sm text-primary hover:text-white">
                  <RotateCw className="h-4 w-4" /> Try again
                </button>
              </div>
            ) : started ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1`}
                title={title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="group flex h-full w-full flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.18),transparent_65%)] text-center text-white transition-colors hover:bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.28),transparent_70%)]"
                aria-label={`Play ${title}`}
              >
                <span className="grid h-16 w-16 place-items-center rounded-full border border-primary/60 bg-primary/20 text-primary transition-transform group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
                <span className="font-display text-sm">Play pitch video</span>
              </button>
            )}
          </div>
          <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-white/45">
            <span>Portfolio film</span>
            <span>16:9</span>
          </div>
        </div>
      </div>
    </section>
  );
};
