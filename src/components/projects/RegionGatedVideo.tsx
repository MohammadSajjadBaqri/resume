import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight, ExternalLink, LoaderCircle, Maximize2, Play, RotateCcw, RotateCw, ShieldCheck } from "lucide-react";
import { detectVisitorLocation } from "@/lib/visitor-location";
import { supabase } from "@/integrations/supabase/client";

interface RegionGatedVideoProps {
  title: string;
  videoId: string;
}

type Availability = "checking" | "available" | "restricted" | "unknown";

async function getVideoAvailability(): Promise<Availability> {
  const [location, adminResult] = await Promise.all([
    detectVisitorLocation(),
    supabase.functions.invoke("visitor-analytics", { body: { action: "admin-status" } }),
  ]);

  if (adminResult.data?.isAdmin === true) return "available";
  if (!location) return "unknown";
  return location.countryCode === "IN" ? "restricted" : "available";
}

export const RegionGatedVideo = ({ title, videoId }: RegionGatedVideoProps) => {
  const [availability, setAvailability] = useState<Availability>("checking");
  const [started, setStarted] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState(false);
  const [playbackKey, setPlaybackKey] = useState(0);
  const [posterFailed, setPosterFailed] = useState(false);
  const playerAnchorRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const playerInView = useInView(playerAnchorRef, { initial: true, amount: 0.35 });
  const isMiniPlayer = started && availability === "available" && !playerInView;

  const checkLocation = async () => {
    setAvailability("checking");
    setAvailability(await getVideoAvailability());
  };

  useEffect(() => {
    let active = true;
    const refreshAvailability = () => {
      void getVideoAvailability().then((nextAvailability) => {
        if (active) setAvailability(nextAvailability);
      });
    };
    refreshAvailability();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(refreshAvailability);
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }} className="border-t border-border/50 py-14">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 font-display text-xs tracking-[0.18em] text-primary">PITCH FILM · PROJECT ARCHIVE</p>
            <h2 className="font-display text-2xl font-semibold text-foreground">{title}</h2>
          </div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            {availability === "available" ? "Region checked" : availability === "restricted" ? "Unavailable" : "Checking access"}
          </div>
        </div>
        <div ref={playerAnchorRef} className={isMiniPlayer ? "relative aspect-video" : "relative"}>
          {isMiniPlayer && (
            <div className="grid aspect-video place-items-center rounded-xl border border-primary/20 bg-card/30 text-center">
              <div><Play className="mx-auto h-5 w-5 text-primary/70" /><p className="mt-2 font-display text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Video playing in mini player</p></div>
            </div>
          )}
          <motion.div
            ref={playerRef}
            layout
            transition={{ layout: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } }}
            className={`group/player ${isMiniPlayer ? "fixed right-4 top-20 z-[70] w-[min(420px,calc(100vw-2rem))] shadow-[0_18px_70px_hsl(0_0%_0%/0.75),0_0_34px_hsl(var(--primary)/0.3)]" : "relative w-full"} aspect-video overflow-hidden rounded-xl border border-primary/35 bg-[radial-gradient(ellipse_at_50%_45%,hsl(var(--primary)/0.12),transparent_58%),linear-gradient(145deg,#06090d,#10151b_58%,#07090d)] ring-1 ring-white/5`}
          >
            {isMiniPlayer && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="absolute inset-x-0 top-0 z-20 flex items-center justify-between border-b border-primary/25 bg-black/75 px-3 py-2 backdrop-blur-md">
                <span className="truncate pr-3 font-display text-[9px] uppercase tracking-[0.14em] text-white/75">Mini player · {title}</span>
                <button type="button" onClick={() => playerAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })} className="inline-flex shrink-0 items-center gap-1 text-[10px] text-primary hover:text-white" aria-label="Return to full video">
                  Return <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
            {availability === "checking" ? (
              <div className="absolute inset-0 grid place-items-center text-center">
                <div><LoaderCircle className="mx-auto h-6 w-6 animate-spin text-primary" /><p className="mt-3 font-display text-xs uppercase tracking-widest text-white/55">Checking access</p></div>
              </div>
            ) : availability === "restricted" ? (
              <div className="absolute inset-0 grid place-items-center text-center">
                <div><ShieldCheck className="mx-auto h-7 w-7 text-white/35" /><p className="mt-3 font-display text-sm text-white/70">Video unavailable</p></div>
              </div>
            ) : availability === "unknown" ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                <p className="text-sm text-white/70">Video availability could not be verified.</p>
                <button type="button" onClick={() => void checkLocation()} className="inline-flex items-center gap-2 border border-primary/40 px-3 py-2 text-xs text-primary transition-colors hover:bg-primary/10">
                  <RotateCw className="h-4 w-4" /> Retry check
                </button>
              </div>
            ) : started ? (
              <>
                <iframe
                  key={playbackKey}
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&rel=0&modestbranding=1&playsinline=1`}
                  title={title}
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  onLoad={() => setLoadingVideo(false)}
                  allowFullScreen
                />
                <AnimatePresence>
                  {loadingVideo && <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-black/70"><div><LoaderCircle className="mx-auto h-7 w-7 animate-spin text-primary" /><p className="mt-3 font-display text-xs uppercase tracking-widest text-white/70">Loading film</p></div></motion.div>}
                </AnimatePresence>
              </>
            ) : (
              <>
                {!posterFailed && <img src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`} alt="" onError={() => setPosterFailed(true)} className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover/player:scale-[1.025]" />}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/35" />
                <div className="absolute left-4 top-4 flex items-center gap-2 border border-white/15 bg-black/60 px-3 py-1.5 backdrop-blur-md sm:left-6 sm:top-6">
                  <span className="h-1.5 w-1.5 animate-pulse bg-primary" />
                  <span className="font-display text-[9px] uppercase tracking-[0.18em] text-white/80">Project pitch</span>
                </div>
                <button
                  type="button"
                  onClick={() => { setLoadingVideo(true); setStarted(true); }}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center text-white"
                  aria-label={`Play ${title}`}
                >
                  <span className="relative grid h-16 w-16 place-items-center rounded-full border border-primary/70 bg-primary/20 text-primary shadow-[0_0_35px_hsl(var(--primary)/0.4)] transition-transform duration-300 group-hover/player:scale-110 sm:h-20 sm:w-20">
                    <span className="absolute inset-[-8px] rounded-full border border-primary/30 transition-transform duration-500 group-hover/player:scale-110" />
                    <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
                  </span>
                  <span className="font-display text-xs uppercase tracking-[0.2em]">Play pitch film</span>
                </button>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="pointer-events-none">
                    <p className="font-display text-base font-semibold text-white sm:text-lg">{title}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/55">YouTube playback</p>
                  </div>
                  <button type="button" onClick={() => { setLoadingVideo(true); setStarted(true); }} className="hidden border border-white/20 bg-black/55 px-3 py-2 font-display text-[10px] uppercase tracking-wider text-white transition-colors hover:border-primary/60 hover:text-primary sm:block">Watch now</button>
                </div>
              </>
            )}
          </motion.div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#080b0f] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.14em] text-white/45">
              <span>NOCTIOR ARCHIVE</span><span className="text-primary/70">/</span><span>16:9</span>
            </div>
            <div className="flex items-center gap-4">
              {started && <button type="button" onClick={() => { setLoadingVideo(true); setPlaybackKey((key) => key + 1); }} className="inline-flex items-center gap-1.5 text-xs text-white/60 transition-colors hover:text-primary"><RotateCcw className="h-3.5 w-3.5" /> Replay</button>}
              {availability === "available" && <button type="button" onClick={() => void playerRef.current?.requestFullscreen().catch(() => undefined)} className="inline-flex items-center gap-1.5 text-xs text-white/60 transition-colors hover:text-primary"><Maximize2 className="h-3.5 w-3.5" /> Full screen</button>}
              {availability === "available" && <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-primary transition-colors hover:text-white"><ExternalLink className="h-3.5 w-3.5" /> YouTube</a>}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
