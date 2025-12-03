import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, Languages } from "lucide-react";

interface Testimonial {
  text: string;
  translation?: string;
  author: string;
  role: string;
  language: "en" | "fa";
}

const testimonials: Testimonial[] = [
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
];

const TestimonialCard = ({ testimonial, index }: { testimonial: Testimonial; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [showTranslation, setShowTranslation] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative"
    >
      {/* Glow effect on hover */}
      <motion.div
        className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/30 via-secondary/30 to-primary/30 opacity-0 blur-xl group-hover:opacity-100 transition-opacity duration-500"
      />
      
      <div className="glass-card-futuristic relative p-6 md:p-8 h-full">
        {/* Quote icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={isInView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
          className="absolute -top-4 -left-2 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg"
          style={{ boxShadow: "0 0 20px hsl(180 100% 50% / 0.4)" }}
        >
          <Quote className="w-5 h-5 text-background" />
        </motion.div>

        {/* Testimonial text */}
        <div className="mt-4 mb-6">
          <p 
            className={`text-foreground/90 leading-relaxed ${
              testimonial.language === "fa" 
                ? "font-nastaleeq text-right text-xl leading-loose" 
                : "text-base"
            }`}
            dir={testimonial.language === "fa" ? "rtl" : "ltr"}
          >
            "{showTranslation && testimonial.translation ? testimonial.translation : testimonial.text}"
          </p>
          
          {/* Translation toggle */}
          {testimonial.translation && (
            <motion.button
              onClick={() => setShowTranslation(!showTranslation)}
              className="mt-3 flex items-center gap-1.5 text-xs text-primary/70 hover:text-primary transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{showTranslation ? "Show Original" : "Translate"}</span>
            </motion.button>
          )}
        </div>

        {/* Author info */}
        <div className="border-t border-primary/20 pt-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
          >
            <p className="font-display font-semibold text-primary">
              {testimonial.author}
            </p>
            <p className="text-muted-foreground text-sm">
              {testimonial.role}
            </p>
          </motion.div>
        </div>

        {/* Decorative corner elements */}
        <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary/20 rounded-tr-xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-secondary/20 rounded-bl-xl opacity-50" />
      </div>
    </motion.div>
  );
};

export const TestimonialsSection = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      
      {/* Floating orbs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 100 + i * 50,
            height: 100 + i * 50,
            background: i % 2 === 0 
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
          transition={{
            duration: 5 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-primary font-display text-sm tracking-widest mb-4"
          >
            TESTIMONIALS
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-display text-3xl md:text-4xl font-bold mb-6"
          >
            <span className="gradient-text">What Teachers Say</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isHeaderInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="neon-line max-w-xs mx-auto"
          />
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};