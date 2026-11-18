import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, Star, ArrowRight } from "lucide-react";

const highlights = [
  {
    year: "2024-25",
    grade: "Class 10",
    board: "ICSE",
    score: "99%",
    highlight: "School Record Breaker",
    description:
      "All-time highest academic record holder in Unity College history. Achieved perfect 100/100 marks (AIR 1 level) in History/Civics/Geography, Urdu, Chemistry, and Biology.",
    achievements: ["AIR 1 in History, Civics & Geography", "AIR 1 in Urdu", "AIR 1 in Chemistry", "AIR 1 in Biology"],
  },
  {
    year: "2026-27",
    grade: "Class 12",
    board: "ISC",
    score: "TBD",
    highlight: "Ongoing",
    description: "In Progress; Preparing for Board Exams.",
    achievements: [],
  },
];

export const AcademicsPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="academics" ref={ref} className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display text-sm tracking-widest mb-4">
            ACADEMIC EXCELLENCE
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            <span className="gradient-text">Board Examinations</span>
          </h2>
          <div className="neon-line max-w-xs mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {highlights.map((item, index) => (
            <motion.div
              key={item.grade}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-8 hover-glow relative overflow-hidden group"
            >
              {/* Give the record card a little extra glow */}
              {item.score === "99%" && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
              )}
              
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-muted-foreground text-sm font-display">
                      {item.year}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {item.grade}
                    </h3>
                    <p className="text-primary text-sm">{item.board} Board</p>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-4xl font-bold gradient-text">
                      {item.score}
                    </div>
                    {item.score === "99%" && (
                      <div className="flex items-center gap-1 text-secondary text-sm mt-1">
                        <Trophy className="h-4 w-4" />
                        <span>{item.highlight}</span>
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mt-4">
                  {item.description}
                </p>

                {item.achievements && item.score !== "TBD" && (
                  <div className="space-y-2 mt-6">
                    <p className="text-muted-foreground text-xs font-display tracking-wider">
                      100 MARKS (AIR 1) IN:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.achievements.map((achievement) => (
                        <span
                          key={achievement}
                          className="px-3 py-1 text-xs bg-primary/10 border border-primary/30 rounded-full text-primary"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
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
            <Link to="/academics">
              View Full Academic History
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
