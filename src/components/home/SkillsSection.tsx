import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { name: "Java Programming", level: 85, startAge: 14 },
  { name: "Web Development (HTML/CSS)", level: 90, startAge: 12 },
  { name: "WordPress Development", level: 80, startAge: 14 },
  { name: "Adobe Photoshop", level: 85, startAge: 10 },
  { name: "AI & Prompt Engineering", level: 90, startAge: 15 },
];

export const SkillsSection = () => {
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
            MY EXPERTISE
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            <span className="gradient-text">Skills & Abilities</span>
          </h2>
          <div className="neon-line max-w-xs mx-auto" />
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-display text-foreground">{skill.name}</span>
                <span className="text-primary text-sm font-display">
                  Started at age {skill.startAge}
                </span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden border border-border/50">
                <motion.div
                  className="h-full rounded-full relative overflow-hidden"
                  style={{
                    background: "linear-gradient(90deg, hsl(180 100% 50%), hsl(200 100% 60%))",
                  }}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                >
                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={isInView ? { x: "200%" } : {}}
                    transition={{ duration: 1.5, delay: 1 + index * 0.1 }}
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
