import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Code, Globe, Coffee, Palette, Sparkles, FileCode } from "lucide-react";

const skills = [
  { name: "Java Programming", level: 85, startAge: 14, icon: Coffee, color: "from-amber-500 to-orange-500" },
  { name: "Web Development (HTML/CSS)", level: 90, startAge: 12, icon: Globe, color: "from-cyan-500 to-blue-500" },
  { name: "WordPress Development", level: 80, startAge: 14, icon: FileCode, color: "from-blue-500 to-indigo-500" },
  { name: "Adobe Photoshop", level: 85, startAge: 10, icon: Palette, color: "from-purple-500 to-pink-500" },
  { name: "AI & Prompt Engineering", level: 90, startAge: 15, icon: Sparkles, color: "from-emerald-500 to-cyan-500" },
];

const SkillOrb = ({ skill, index, isInView }: { skill: typeof skills[0]; index: number; isInView: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, type: "spring" }}
      className="relative flex flex-col items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Floating orb */}
      <motion.div
        className="relative"
        animate={{
          y: [0, -10, 0],
          rotateY: isHovered ? 180 : 0,
        }}
        transition={{
          y: { duration: 3 + index * 0.5, repeat: Infinity, ease: "easeInOut" },
          rotateY: { duration: 0.6 },
        }}
      >
        {/* Glow ring */}
        <motion.div
          className={`absolute inset-0 rounded-full bg-gradient-to-r ${skill.color} blur-xl`}
          animate={{
            scale: isHovered ? 1.5 : 1,
            opacity: isHovered ? 0.6 : 0.3,
          }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Main orb */}
        <motion.div
          className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br ${skill.color} p-[2px] cursor-pointer`}
          whileHover={{ scale: 1.1 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="w-full h-full rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <Icon className="w-8 h-8 md:w-10 md:h-10 text-foreground" />
          </div>
        </motion.div>
      </motion.div>

      {/* Skill name */}
      <motion.div
        className="mt-4 text-center"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 + index * 0.1 }}
      >
        <p className="font-display text-sm text-foreground">{skill.name}</p>
        <p className="text-xs text-muted-foreground">Since age {skill.startAge}</p>
      </motion.div>

      {/* Hover tooltip */}
      <motion.div
        className="absolute -top-16 left-1/2 -translate-x-1/2 px-4 py-2 glass-card text-sm font-display whitespace-nowrap"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
        transition={{ duration: 0.2 }}
      >
        <span className={`bg-gradient-to-r ${skill.color} bg-clip-text text-transparent font-bold`}>
          {skill.level}%
        </span>
        {" "}Proficiency
      </motion.div>
    </motion.div>
  );
};

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/5 blur-2xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-secondary/5 blur-2xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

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

        {/* Floating orbs grid */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 max-w-4xl mx-auto mb-16">
          {skills.map((skill, index) => (
            <SkillOrb key={skill.name} skill={skill} index={index} isInView={isInView} />
          ))}
        </div>

        {/* Progress bars */}
        <div className="max-w-3xl mx-auto space-y-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name + "-bar"}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-display text-sm text-foreground">{skill.name}</span>
                <motion.span 
                  className="text-primary text-sm font-display"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 1.5 + index * 0.1 }}
                >
                  {skill.level}%
                </motion.span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden border border-border/50">
                <motion.div
                  className={`h-full rounded-full relative overflow-hidden bg-gradient-to-r ${skill.color}`}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: 1 + index * 0.1, ease: "easeOut" }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={isInView ? { x: "200%" } : {}}
                    transition={{ duration: 1.5, delay: 1.5 + index * 0.1 }}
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