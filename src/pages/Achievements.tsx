import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Trophy, Medal, Star, Award, BookOpen, Info } from "lucide-react";

const achievements = [
  { id: 1, title: "Champs Talent Search Test 2024 by TMT", description: "Overall 1st Rank in India (Class 9)", tier: "gold", icon: Trophy },
  { id: 2, title: "Nishan E Rehmat Award", description: "For ICSE Board Excellence (Class 10, 99%)", tier: "gold", icon: Award },
  { id: 3, title: "Dr. APJ Abdul Kalam Achievement Award", description: "For ICSE Board Excellence", tier: "gold", icon: Award },
  { id: 4, title: "Champs Talent Search Test 2025 by TMT", description: "Top 3 in Lucknow District (Class 10)", tier: "gold", icon: Trophy },
  { id: 5, title: "Champs Talent Search Test 2023 by TMT", description: "Top 3 in Lucknow District (Class 8)", tier: "gold", icon: Trophy },
  { id: 6, title: "Silverzone English Olympiad 2023-24", description: "Class Rank 1 & 24th State Rank (Level 2); 68th State Rank (Level 1)", tier: "gold", icon: Medal },
  { id: 7, title: "International HOTS Olympiad", description: "Stanine Score of 9 Overall (Class 10)", tier: "gold", icon: Star },
  { id: 8, title: "Silverzone Mathematics Olympiad 2023-24", description: "Class Rank 1st", tier: "silver", icon: Medal },
  { id: 9, title: "Best Student of the Year", description: "Class 8, Year 2023-2024", tier: "silver", icon: Star },
  { id: 10, title: "Best Disciplined Student", description: "Year 2023-2024 (Class 9)", tier: "silver", icon: Star },
  { id: 11, title: "Deen Aur Hum Classes", description: "Overall Rank 1, 100% Score (Level 1)", tier: "silver", icon: BookOpen },
  { id: 12, title: "Ghadeer Aur Hum Classes", description: "Overall Rank 3", tier: "silver", icon: BookOpen },
  { id: 13, title: "School Mathematics Olympiad", description: "3rd Rank & Bronze Medal (Class 9)", tier: "bronze", icon: Medal },
  { id: 14, title: "School Mathematics Olympiad Round 2", description: "2nd Rank & Silver Medal (Class 7, 2021-22)", tier: "silver", icon: Medal },
  { id: 15, title: "School Mathematics Olympiad", description: "3rd Rank (Class 7, 2021-22)", tier: "bronze", icon: Medal },
  { id: 16, title: "Interschool Word Relay Writing - Affluence 2025", description: "1st Position at St. Clares Convent (Class 11)", tier: "gold", icon: Trophy },
  { id: 17, title: "Intersection Declamation Contest", description: "1st Rank (Year 2023-2024)", tier: "silver", icon: Award },
  { id: 18, title: "Creative Writing Competition", description: "1st Prize (Class 9, 2023-24)", tier: "silver", icon: Award },
  { id: 19, title: "Collage Making Competition", description: "2nd Position (Class 7, 2021-22)", tier: "bronze", icon: Award },
  { id: 20, title: "Spelling Bee Competition", description: "2nd Position (Class 2, 2016-17)", tier: "bronze", icon: Award },
  { id: 21, title: "Deen Aur Hum Classes", description: "100% Attendance Award", tier: "bronze", icon: BookOpen },
];

const participations = [
  { id: 22, title: "Oxford Said Burjeel Holdings Climate Change Challenge", year: "2024 & 2025" },
  { id: 23, title: "Inno Mark - Business Pitching Competition", event: "Angelorum 2025 by Loreto Convent" },
  { id: 24, title: "Token Script - Poetry & Graphic Design", event: "Constantia 2025, La Martiniere College (Class 11)" },
  { id: 25, title: "IT Olympiad", year: "2022-2023" },
  { id: 26, title: "Collage Making - Gandhi House", event: "School Competition" },
  { id: 27, title: "Urdu Drama", event: "School Performance" },
];

const getTierStyles = (tier: string) => {
  switch (tier) {
    case "gold":
      return {
        card: "from-amber-500/20 to-yellow-500/10 border-amber-500/50",
        icon: "bg-amber-500/20 border-amber-500/50 text-amber-400",
      };
    case "silver":
      return {
        card: "from-slate-400/20 to-slate-300/10 border-slate-400/50",
        icon: "bg-slate-400/20 border-slate-400/50 text-slate-300",
      };
    case "bronze":
      return {
        card: "from-orange-700/20 to-orange-600/10 border-orange-600/50",
        icon: "bg-orange-600/20 border-orange-600/50 text-orange-400",
      };
    default:
      return {
        card: "from-primary/20 to-primary/10 border-primary/50",
        icon: "bg-primary/20 border-primary/50 text-primary",
      };
  }
};

const Achievements = () => {
  return (
    <Layout>
      <section className="py-20 min-h-screen">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-primary font-display text-sm tracking-widest mb-4">
              RECOGNITIONS
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Achievements & Awards</span>
            </h1>
            <div className="neon-line max-w-xs mx-auto mb-8" />
            <p className="text-muted-foreground">
              A complete record of all my achievements and participations
            </p>
          </motion.div>

          {/* Achievements Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="font-display text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
              <Trophy className="h-6 w-6 text-amber-400" />
              Achievements ({achievements.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => {
                const styles = getTierStyles(achievement.tier);
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className={`glass-card p-6 hover-glow bg-gradient-to-br ${styles.card}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg border ${styles.icon}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-sm font-semibold text-foreground leading-tight">
                            {achievement.title}
                          </h3>
                          <span className="text-xs text-muted-foreground">#{achievement.id}</span>
                        </div>
                        <p className="text-muted-foreground text-xs mt-2">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Participations */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="font-display text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
              <Star className="h-6 w-6 text-primary" />
              Participations ({participations.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {participations.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="glass-card-subtle p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-sm font-medium text-foreground">
                      {item.title}
                    </h3>
                    <span className="text-xs text-muted-foreground">#{item.id}</span>
                  </div>
                  <p className="text-muted-foreground text-xs mt-1">
                    {item.year || item.event}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 p-4 bg-muted/30 border border-border/50 rounded-lg flex items-start gap-3"
          >
            <Info className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
            <p className="text-muted-foreground text-sm">
              Proof of all achievements and certificates can be provided upon request. 
              Contact me for verification of any listed accomplishment.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Achievements;
