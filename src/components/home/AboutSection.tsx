import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, BookOpen, Code, Palette, Brain, Users } from "lucide-react";

const highlights = [
  {
    icon: Award,
    title: "Head Boy",
    description: "Unity College, 2026",
  },
  {
    icon: BookOpen,
    title: "Editorial Board",
    description: "School Annual Magazine",
  },
  {
    icon: Users,
    title: "President",
    description: "English Literary Club, Unity College",
  },
  {
    icon: Brain,
    title: "Founding Member",
    description: "AI Club, Unity College",
  },
  {
    icon: Award,
    title: "Record Breaker",
    description: "ICSE School Record — 99%",
  },
  {
    icon: Code,
    title: "Code Enthusiast",
    description: "Java, HTML, CSS, WordPress",
  },
  {
    icon: Palette,
    title: "Graphic Designer",
    description: "Adobe Photoshop Expert",
  },
  {
    icon: BookOpen,
    title: "Multilingual",
    description: "English, Hindi, Urdu, Persian, Arabic",
  },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display text-sm tracking-widest mb-4">
            ABOUT ME
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            <span className="gradient-text">Who I Am</span>
          </h2>
          <div className="neon-line max-w-xs mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 hover-glow group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
