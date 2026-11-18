import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Languages } from "lucide-react";

interface Testimonial {
  text: string;
  translation?: string;
  author: string;
  role: string;
  language: "en" | "fa";
}

const testimonials: Testimonial[] = [
  {
    text: "He is the most intelligent and sincere student of the class",
    author: "Mr. Jai Banerjee",
    role: "Computer Teacher & Class Teacher (Class 9 & 10)",
    language: "en",
  },
  {
    text: "Sajjad is an asset to the class. He is the PRIDE of the class. Sajjad is a sincere and diligent child.",
    author: "Mrs. Sabiha Salman",
    role: "English Teacher & Class Teacher (Class 6, 7 & 8)",
    language: "en",
  },
  {
    text: "With Sajjad's hard-working and pleasant attitude, he will always be a pleasant addition to any class. Sajjad demonstrates hard work and produces quality results. I enjoyed having him in my class.",
    author: "Mrs. Huda Ameer",
    role: "English Teacher & Class Teacher (Class 5)",
    language: "en",
  },
  {
    text: "ایشان در کارهای خاندان و نوشتن تمرین ها و سوال ها و جواب ها خیلی منظم است بچه ای آرام و فعال است لذا شایسته تشویق است",
    translation: "He is very organized in his homework and writing exercises, questions and answers. He is a calm and active child, therefore worthy of encouragement.",
    author: "Quran Teacher",
    role: "Islamic Studies",
    language: "fa",
  },
  {
    text: "در کلاس بسیار آرام و منظم است و در درس ها خوب یا عالی است",
    translation: "He is very calm and organized in class and is good or excellent in his lessons.",
    author: "Mr. Taheri Nehad",
    role: "Persian Teacher",
    language: "fa",
  },
];

const SLIDE_DURATION = 7000;

export const TestimonialsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInViewRef = useRef(false);
  const [isInView, setIsInView] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      setShowTranslation(false);
      setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
    },
    []
  );

  const goTo = useCallback((i: number) => {
    setShowTranslation(false);
    setIndex(i);
  }, []);

  // Cycle quotes, but pause on hover, focus, off-screen, or reduced motion.
  useEffect(() => {
    if (!isInView || paused || prefersReducedMotion) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
      setShowTranslation(false);
    }, SLIDE_DURATION);
    return () => clearInterval(t);
  }, [isInView, paused, prefersReducedMotion, index]);

  const testimonial = testimonials[index];
  const isShowingPersianOriginal = testimonial.language === "fa" && !showTranslation;

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden">
      {/* Set the scene */}
      <div className="absolute inset-0 cyber-grid opacity-30" />

      {/* Soft floating glows */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 100 + i * 50,
            height: 100 + i * 50,
            background:
              i % 2 === 0
                ? "radial-gradient(circle, hsl(180 100% 50% / 0.1) 0%, transparent 70%)"
                : "radial-gradient(circle, hsl(280 100% 60% / 0.1) 0%, transparent 70%)",
            left: `${10 + i * 20}%`,
            top: `${20 + (i % 3) * 30}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 5 + i * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="container mx-auto px-4 relative z-10">
        {/* Section intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-primary font-display text-sm tracking-widest mb-4">
            TESTIMONIALS
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            <span className="gradient-text">What Teachers Say</span>
          </h2>
          <div className="neon-line max-w-xs mx-auto" />
        </motion.div>

        {/* Quote carousel */}
        <div
          ref={ref}
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div
            className="relative"
            aria-roledescription="carousel"
            aria-label="Teacher testimonials"
          >
            <div aria-live="polite" className="min-h-[300px] md:min-h-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 60, rotateY: 8 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -60, rotateY: -8 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="glass-card-futuristic relative p-8 md:p-10"
                >
                  {/* Quote marker */}
                  <div
                    className="absolute -top-4 left-8 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg"
                    style={{ boxShadow: "0 0 20px hsl(180 100% 50% / 0.4)" }}
                  >
                    <Quote className="w-5 h-5 text-background" />
                  </div>

                  {/* The testimonial */}
                  <div className="mt-6 mb-6">
                    <p
                      className={`text-foreground/90 leading-relaxed ${
                        isShowingPersianOriginal
                          ? "font-nastaleeq text-right text-xl md:text-2xl leading-loose"
                          : "text-base md:text-lg"
                      }`}
                      dir={isShowingPersianOriginal ? "rtl" : "ltr"}
                    >
                      "{showTranslation && testimonial.translation ? testimonial.translation : testimonial.text}"
                    </p>

                    {testimonial.translation && (
                      <button
                        onClick={() => setShowTranslation((s) => !s)}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs text-primary/70 hover:text-primary transition-colors"
                        aria-pressed={showTranslation}
                      >
                        <Languages className="w-3.5 h-3.5" />
                        <span>{showTranslation ? "Show Original" : "Translate"}</span>
                      </button>
                    )}
                  </div>

                  {/* Who said it */}
                  <div className="border-t border-primary/20 pt-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display font-semibold text-primary">
                        {testimonial.author}
                      </p>
                      <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                    </div>
                    <p className="text-muted-foreground/60 text-xs font-display whitespace-nowrap">
                      {index + 1} / {testimonials.length}
                    </p>
                  </div>

                  {/* Corner accents */}
                  <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary/20 rounded-tr-xl opacity-50" />
                  <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-secondary/20 rounded-bl-xl opacity-50" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Jump between quotes */}
            <div className="mt-6 flex items-center justify-center gap-6">
              <button
                onClick={() => go(-1)}
                className="soft-press p-2.5 rounded-full border border-border/60 glass-card-subtle text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Quote shortcuts */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
                {testimonials.map((t, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Testimonial from ${t.author}`}
                    onClick={() => goTo(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index
                        ? "w-8 bg-gradient-to-r from-primary to-secondary shadow-[0_0_10px_hsl(180_100%_50%/0.5)]"
                        : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => go(1)}
                className="soft-press p-2.5 rounded-full border border-border/60 glass-card-subtle text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
