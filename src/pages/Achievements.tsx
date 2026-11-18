import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Trophy, Medal, Star, Award, BookOpen, Info, Users, Zap, GraduationCap } from "lucide-react";

// Keep awards grouped so the highlights are easy to scan.
const academicAwards = [
  { id: 1, title: "ICSE (99%) All-Time School Record Breaker", description: "Nishan E Rehmat Award & Dr. APJ Abdul Kalam Achievement Award for 99% (Class 10, 2025)", tier: "gold", icon: Award },
  { id: 2, title: "Best Student of the Year", description: "Class 8, 2024 & Class 11, 2026", tier: "gold", icon: Star },
  { id: 23, title: "Head Boy of the School", description: "Unity College, Class 12, 2026–27", tier: "gold", icon: Award },
  { id: 3, title: "Best Disciplined Student of the Year", description: "Class 9, 2024", tier: "gold", icon: Star },
  { id: 22, title: "Best Monitor of the Year", description: "Class 11, 2026", tier: "gold", icon: Star },
  { id: 28, title: "Class Monitor & Representative", description: "Unity College, Classes 8–12", tier: "silver", icon: Users },
  { id: 24, title: "Editorial Board Member", description: "School Annual Magazine, Unity College, 2026", tier: "gold", icon: BookOpen },
];

const competitiveExams = [
  {
    id: 4, 
    title: "Champs Talent Search Test (TMT)", 
    description: "Overall 1st Rank in India (Class 9, 2024) • Top 3 in Lucknow (Class 10, 2025) • Top 3 in Lucknow (Class 8, 2023)", 
    tier: "gold", 
    icon: Trophy 
  },
  { id: 6, title: "International HOTS Olympiad", description: "Stanine Score of 9 Overall (Class 10, 2025)", tier: "gold", icon: Zap },
  { id: 5, title: "Silverzone English Olympiad", description: "Class Rank 1 & 24th State Rank in Level 2; 68th State Rank in Level 1 (Class 9, 2024)", tier: "gold", icon: Medal },
  { id: 7, title: "Silverzone Mathematics Olympiad", description: "Class Rank 1 (Class 9, 2024)", tier: "silver", icon: Medal },
  { id: 8, title: "School Mathematics Olympiad", description: "3rd Rank & Bronze Medal (Class 9, 2024) • 2nd Rank & Silver Medal Round 2 (Class 7, 2022) • 3rd Rank (Class 7, 2022)", tier: "silver", icon: Medal },
];

const interschoolEvents = [
  { id: 29, title: "Prometheus Forge - Coding Competition", event: "Aetherion 2026", organizer: "Modern Academy", position: "1st Position", year: "Class 12, 2026", tier: "gold", icon: Trophy },
  { id: 26, title: "Code Wiz - Coding Competition", event: "Techvista 2026", organizer: "Seth MR Jaipuria School", position: "1st Position", year: "Class 12, 2026", tier: "gold", icon: Trophy },
  { id: 9, title: "Word Relay Writing Competition", event: "Affluence 2025", organizer: "St. Clares Convent", position: "1st Position", year: "Class 11, 2025", tier: "gold", icon: Trophy },
  { id: 25, title: "Cerebro Clash - Science Quiz", event: "Ad Astra 2026", organizer: "St Agnes Loreto Day School", position: "Participant", year: "Class 12, 2026", tier: "participation", icon: Users },
  { id: 30, title: "Pen-The-End - Writing Competition", event: "Expressions 2026", organizer: "St. Francis College", position: "Participant", year: "Class 12, 2026", tier: "participation", icon: Users },
  { id: 10, title: "Inno Mark - Business Pitching", event: "Angelorum 2025", organizer: "Loreto Convent", position: "Participant", year: "Class 11, 2025", tier: "participation", icon: Users },
  { id: 11, title: "Token Script - Poetry & Graphic Design", event: "Constantia 2025", organizer: "La Martiniere College", position: "Participant", year: "Class 11, 2025", tier: "participation", icon: Users },
];

const schoolEvents = [
  { id: 12, title: "Intersection Declamation Contest", description: "1st Rank (Class 9, 2024)", tier: "silver", icon: Award },
  { id: 13, title: "Creative Writing Competition", description: "1st Prize (Class 9, 2024)", tier: "silver", icon: Award },
  { id: 27, title: "Inter-House Mathematics Quiz", description: "2nd Rank (Class 12, 2027)", tier: "silver", icon: Medal },
  { id: 14, title: "Collage Making Competition", description: "2nd Position (Class 7, 2022)", tier: "bronze", icon: Award },
  { id: 15, title: "Spelling Bee Competition", description: "2nd Position (Class 2, 2017)", tier: "bronze", icon: Award },
];

const religiousEducation = [
  { id: 16, title: "Deen Aur Hum Classes", description: "Overall Rank 1 with 100% Score in Level 1 • 100% Attendance Award", tier: "gold", icon: BookOpen },
  { id: 17, title: "Ghadeer Aur Hum Classes", description: "Overall Rank 3", tier: "silver", icon: BookOpen },
];

const otherParticipations = [
  { id: 18, title: "Oxford Said Burjeel Holdings Climate Change Challenge", year: "2024 & 2025" },
  { id: 19, title: "IT Olympiad", year: "2023" },
  { id: 20, title: "Collage Making - Gandhi House Representative", year: "School Competition" },
  { id: 21, title: "Urdu Drama", year: "School Performance" },
];

const getTierStyles = (tier: string) => {
  switch (tier) {
    case "gold":
      return {
        card: "from-amber-500/20 via-yellow-500/10 to-orange-500/10 border-amber-400/60",
        icon: "bg-gradient-to-br from-amber-500/30 to-yellow-500/20 border-amber-400/60 text-amber-300",
        glow: "shadow-[0_0_30px_hsl(45_100%_50%/0.2)]",
      };
    case "silver":
      return {
        card: "from-slate-300/20 via-gray-400/10 to-slate-500/10 border-slate-300/60",
        icon: "bg-gradient-to-br from-slate-300/30 to-gray-400/20 border-slate-300/60 text-slate-200",
        glow: "shadow-[0_0_20px_hsl(220_20%_70%/0.15)]",
      };
    case "bronze":
      return {
        card: "from-orange-600/20 via-amber-700/10 to-orange-800/10 border-orange-500/50",
        icon: "bg-gradient-to-br from-orange-600/30 to-amber-700/20 border-orange-500/50 text-orange-300",
        glow: "shadow-[0_0_15px_hsl(25_100%_50%/0.1)]",
      };
    case "participation":
      return {
        card: "from-primary/10 via-cyan-500/5 to-primary/10 border-primary/40",
        icon: "bg-gradient-to-br from-primary/20 to-cyan-500/10 border-primary/40 text-primary",
        glow: "",
      };
    default:
      return {
        card: "from-primary/20 to-primary/10 border-primary/50",
        icon: "bg-primary/20 border-primary/50 text-primary",
        glow: "",
      };
  }
};

const CategorySection = ({ 
  title, 
  icon: Icon, 
  items, 
  iconColor,
  delay = 0 
}: { 
  title: string; 
  icon: typeof Trophy; 
  items: typeof academicAwards;
  iconColor: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className="mb-12"
  >
    <div className="flex items-center gap-3 mb-6">
      <motion.div 
        className={`p-2.5 rounded-xl bg-gradient-to-br ${iconColor} border border-current/30`}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        <Icon className="h-5 w-5" />
      </motion.div>
      <h2 className="font-display text-xl font-bold text-foreground">
        {title}
      </h2>
    </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((item, index) => {
        const styles = getTierStyles(item.tier);
        const ItemIcon = item.icon;
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, y: -3 }}
            className={`glass-card glass-accent-${item.tier} p-5 bg-gradient-to-br ${styles.card} ${styles.glow} transition-all duration-300`}
          >
            <div className="flex items-start gap-4">
              <motion.div 
                className={`p-2.5 rounded-lg border ${styles.icon} flex-shrink-0`}
                whileHover={{ rotate: 10 }}
              >
                <ItemIcon className="h-5 w-5" />
              </motion.div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-sm font-semibold text-foreground leading-tight mb-1">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  </motion.div>
);

const InterschoolSection = ({ delay = 0 }: { delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className="mb-12"
  >
    <div className="flex items-center gap-3 mb-6">
      <motion.div 
        className="p-2.5 rounded-xl bg-gradient-to-br from-secondary/30 to-purple-500/20 text-secondary border border-current/30"
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        <Users className="h-5 w-5" />
      </motion.div>
      <h2 className="font-display text-xl font-bold text-foreground">
        Inter-School Competitions
      </h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {interschoolEvents.map((item, index) => {
        const styles = getTierStyles(item.tier);
        const ItemIcon = item.icon;
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, y: -3 }}
            className={`glass-card glass-accent-${item.tier} p-5 bg-gradient-to-br ${styles.card} ${styles.glow} transition-all duration-300`}
          >
            <div className="flex items-start gap-4">
              <motion.div 
                className={`p-2.5 rounded-lg border ${styles.icon} flex-shrink-0`}
                whileHover={{ rotate: 10 }}
              >
                <ItemIcon className="h-5 w-5" />
              </motion.div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-sm font-semibold text-foreground leading-tight mb-1">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {item.event} by {item.organizer}
                </p>
                <p className="text-primary text-xs mt-1 font-medium">
                  {item.position} • {item.year}
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  </motion.div>
);

const Achievements = () => {
  return (
    <Layout>
      <section className="py-20 min-h-screen">
        <div className="container mx-auto px-4">
          {/* Page intro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.p 
              className="text-primary font-display text-sm tracking-widest mb-4"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              RECOGNITIONS
            </motion.p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Achievements & Awards</span>
            </h1>
            <motion.div 
              className="neon-line max-w-xs mx-auto mb-8"
              animate={{ scaleX: [0, 1] }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <p className="text-muted-foreground max-w-xl mx-auto">
              A record of selected achievements, sorted by category
            </p>
          </motion.div>

          {/* Academic awards */}
          <CategorySection 
            title="Academic Excellence" 
            icon={GraduationCap} 
            items={academicAwards}
            iconColor="from-amber-500/30 to-yellow-500/20 text-amber-400"
            delay={0.1}
          />

          {/* Competition results */}
          <CategorySection 
            title="Competitive Examinations" 
            icon={Trophy} 
            items={competitiveExams}
            iconColor="from-primary/30 to-cyan-500/20 text-primary"
            delay={0.2}
          />

          {/* Inter-school events */}
          <InterschoolSection delay={0.3} />

          {/* School competitions */}
          <CategorySection 
            title="School Competitions" 
            icon={Award} 
            items={schoolEvents}
            iconColor="from-blue-500/30 to-cyan-500/20 text-blue-400"
            delay={0.4}
          />

          {/* Religious studies */}
          <CategorySection 
            title="Religious Education" 
            icon={BookOpen} 
            items={religiousEducation}
            iconColor="from-emerald-500/30 to-green-500/20 text-emerald-400"
            delay={0.5}
          />

          {/* Other participations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div 
                className="p-2.5 rounded-xl bg-gradient-to-br from-muted to-muted/50 text-muted-foreground border border-border"
                whileHover={{ scale: 1.1 }}
              >
                <Star className="h-5 w-5" />
              </motion.div>
              <h2 className="font-display text-xl font-bold text-foreground">
                Other Participations
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherParticipations.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card-subtle p-4 hover:border-primary/30 transition-all duration-300"
                >
                  <h3 className="font-display text-sm font-medium text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-xs">
                    {item.year}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Proof is available on request */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-4 bg-muted/20 border border-border/50 rounded-xl flex items-start gap-3"
          >
            <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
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
