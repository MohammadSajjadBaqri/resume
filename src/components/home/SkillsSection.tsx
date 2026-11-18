import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Coffee,
  Code,
  FileCode,
  Palette,
  LayoutTemplate,
  Megaphone,
  Sparkles,
  Zap,
  Terminal,
  PenTool,
  Bot,
} from "lucide-react";

interface Skill {
  name: string;
  description: string;
  icon: typeof Coffee;
}

interface SkillGroup {
  title: string;
  icon: typeof Coffee;
  accent: {
    border: string;
    glow: string;
    chip: string;
    text: string;
    line: string;
  };
  skills: Skill[];
}

const groups: SkillGroup[] = [
  {
    title: "Core Development",
    icon: Terminal,
    accent: {
      border: "border-primary/30",
      glow: "hover:shadow-[0_0_35px_hsl(180_100%_50%/0.18)]",
      chip: "bg-primary/10 border-primary/30",
      text: "text-primary",
      line: "from-transparent via-primary to-transparent",
    },
    skills: [
      {
        name: "Java Programming",
        description: "Began coding at age 14. Skilled in core OOP, data logic, and calculations.",
        icon: Coffee,
      },
      {
        name: "HTML5 & CSS3",
        description: "Started web design at age 12 (Class 6); expanded advanced styling skills via Skillshare.",
        icon: Code,
      },
      {
        name: "WordPress Development",
        description: "Customizing themes, plugins, and site optimization since Class 9.",
        icon: FileCode,
      },
    ],
  },
  {
    title: "Graphic Design & Media",
    icon: PenTool,
    accent: {
      border: "border-secondary/30",
      glow: "hover:shadow-[0_0_35px_hsl(280_100%_60%/0.18)]",
      chip: "bg-secondary/10 border-secondary/30",
      text: "text-secondary",
      line: "from-transparent via-secondary to-transparent",
    },
    skills: [
      {
        name: "Adobe Photoshop",
        description: "Proficient in visual editing, digital art assets, poster layouts, and wallpaper creation.",
        icon: Palette,
      },
      {
        name: "UI/UX Layout Design",
        description: "Designing responsive website mockups and aesthetic layouts for web applications.",
        icon: LayoutTemplate,
      },
      {
        name: "Social Media Content Creation",
        description: "Produced digital flyers and managed social media assets for trust accounts.",
        icon: Megaphone,
      },
    ],
  },
  {
    title: "AI Tools & Workflows",
    icon: Bot,
    accent: {
      border: "border-emerald-400/30",
      glow: "hover:shadow-[0_0_35px_hsl(160_100%_45%/0.18)]",
      chip: "bg-emerald-500/10 border-emerald-400/30",
      text: "text-emerald-400",
      line: "from-transparent via-emerald-400 to-transparent",
    },
    skills: [
      {
        name: "AI Tools Exploration",
        description: "Early adopter of AI models; using them hands-on for creative assets, research, and problem-solving.",
        icon: Sparkles,
      },
      {
        name: "Developer Productivity",
        description: "Leveraging AI workflows to accelerate full-stack development and problem-solving.",
        icon: Zap,
      },
    ],
  },
];

const SkillCard = ({
  skill,
  group,
  index,
  isInView,
}: {
  skill: Skill;
  group: SkillGroup;
  index: number;
  isInView: boolean;
}) => {
  const Icon = skill.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={`glass-card-futuristic p-5 border ${group.accent.border} ${group.accent.glow} transition-all duration-300 h-full`}
    >
      <div className="flex items-start gap-4">
        <div className={`p-2.5 rounded-lg border ${group.accent.chip} flex-shrink-0`}>
          <Icon className={`h-5 w-5 ${group.accent.text}`} />
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold text-foreground leading-tight mb-1.5">
            {skill.name}
          </h3>
          <p className="text-muted-foreground text-xs leading-relaxed">
            {skill.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="py-20 relative overflow-hidden">
      {/* Soft background glows */}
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

      <div className="container mx-auto px-4 relative">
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

        <div className="space-y-12 max-w-5xl mx-auto">
          {groups.map((group, gi) => (
            <div key={group.title}>
              {/* Skill group title */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: gi * 0.15 }}
                className="flex items-center gap-3 mb-5"
              >
                <div className={`p-2 rounded-lg border ${group.accent.chip}`}>
                  <group.icon className={`h-4 w-4 ${group.accent.text}`} />
                </div>
                <h3 className="font-display text-base font-bold text-foreground tracking-wide">
                  {group.title}
                </h3>
                <div className={`flex-1 h-px bg-gradient-to-r ${group.accent.line} opacity-50`} />
              </motion.div>

              {/* The skills in this group */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.skills.map((skill, si) => (
                  <SkillCard
                    key={skill.name}
                    skill={skill}
                    group={group}
                    index={gi * 3 + si}
                    isInView={isInView}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
