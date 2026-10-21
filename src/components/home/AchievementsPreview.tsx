import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, Medal, Star, ArrowRight } from "lucide-react";

const topAchievements = [
  {
    icon: Trophy,
    title: "Champs Talent Search Test (TMT)",
    description: "Overall 1st Rank in India (Class 9, 2024)",
    tier: "gold",
  },
  {
    icon: Medal,
    title: "ICSE (99%) All-Time School Record Breaker",
    description: "Nishan E Rehmat & Dr. APJ Abdul Kalam Award (Class 10, 2025)",
    tier: "gold",
  },
  {
    icon: Star,
    title: "Best Student of the Year",
    description: "Class 8, 2024 & Class 11, 2026",
    tier: "gold",
  },
  {
    icon: Star,
    title: "Best Monitor of the Year",
    description: "Class 11, 2026",
    tier: "gold",
  },
];

export const AchievementsPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const getTierStyles = (tier: string) => {
    switch (tier) {
      case "gold":
        return "from-amber-500/20 to-yellow-500/10 border-amber-500/50";
      case "silver":
        return "from-slate-400/20 to-slate-300/10 border-slate-400/50";
      default:
        return "from-primary/20 to-primary/10 border-primary/50";
    }
  };

  return (
    <section id="achievements" ref={ref} className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display text-sm tracking-widest mb-4">
            RECOGNITIONS
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            <span className="gradient-text">Top Achievements</span>
          </h2>
          <div className="neon-line max-w-xs mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {topAchievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-card p-6 hover-glow bg-gradient-to-br ${getTierStyles(achievement.tier)}`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  achievement.tier === "gold" 
                    ? "bg-amber-500/20 border border-amber-500/50" 
                    : "bg-primary/10 border border-primary/30"
                }`}>
                  <achievement.icon className={`h-6 w-6 ${
                    achievement.tier === "gold" ? "text-amber-400" : "text-primary"
                  }`} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    {achievement.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button variant="outline" asChild>
            <Link to="/achievements">
              View Selected Achievements
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
