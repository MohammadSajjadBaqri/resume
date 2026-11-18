import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { GraduationCap, ExternalLink } from "lucide-react";

const academicHistory = [
  { year: "2026-27", grade: "ISC Class 12", school: "Unity College", score: "TBD", status: "ongoing" },
  { year: "2025-26", grade: "ISC Class 11", school: "Unity College", score: "92.50%", status: "complete" },
  { year: "2024-25", grade: "ICSE Class 10", school: "Unity College", score: "99%", status: "record", highlight: "School Record Breaker" },
  { year: "2023-24", grade: "ICSE Class 9", school: "Unity College", score: "95.71%", status: "complete" },
  { year: "2022-23", grade: "ICSE Class 8", school: "Unity College", score: "94.85%", status: "complete" },
  { year: "2021-22", grade: "ICSE Class 7", school: "Unity College", score: "96.74%", status: "complete" },
  { year: "2020-21", grade: "ICSE Class 6", school: "Unity College", score: "88.64%", status: "complete" },
  { year: "2019-20", grade: "ICSE Class 5", school: "Unity College", score: "84.2%", status: "complete" },
  { year: "2018-19", grade: "CBSE Class 4", school: "Tawheed School", score: "96.61%", status: "complete" },
  { year: "2017-18", grade: "CBSE Class 3", school: "Tawheed School", score: "95.64%", status: "complete" },
  { year: "2016-17", grade: "CBSE Class 2", school: "Tawheed School", score: "94.01%", status: "complete" },
  { year: "2015-16", grade: "CBSE Class 1", school: "Tawheed School", score: "95.61%", status: "complete" },
  { year: "2014-15", grade: "CBSE UKG", school: "Tawheed School", score: "96%", status: "complete" },
  { year: "2013-14", grade: "CBSE LKG", school: "Tawheed School", score: "100%", status: "complete" },
  { year: "2012-13", grade: "CBSE Nursery", school: "Tawheed School", score: "96%", status: "complete" },
];

const education = [
  {
    period: "Nursery to Class IV",
    school: "Tawheed School For Foreign Students",
    location: "Qom, Islamic Republic of Iran",
    board: "CBSE & Al-Mustafa International University",
  },
  {
    period: "Class V to XII",
    school: "Unity College",
    location: "Lucknow, India",
    board: "ICSE & ISC Board",
  },
];

const TimelineItem = ({ item, index }: { item: typeof academicHistory[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "record":
        return "border-amber-500/50 bg-gradient-to-br from-amber-500/20 to-yellow-500/10";
      case "ongoing":
        return "border-secondary/50 bg-gradient-to-br from-secondary/20 to-secondary/10";
      default:
        return "border-primary/30 bg-card/60";
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={`relative flex ${index % 2 === 0 ? "md:justify-start" : "md:justify-end"} w-full`}
    >
      <div className={`glass-card p-6 w-full md:w-[45%] ${getStatusColor(item.status)} hover-glow`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-muted-foreground text-sm font-display">{item.year}</p>
            <h3 className="font-display text-xl font-bold text-foreground mt-1">
              {item.grade}
            </h3>
            <p className="text-primary text-sm">{item.school}</p>
            {item.highlight && (
              <p className="text-amber-400 text-xs mt-2 font-display">{item.highlight}</p>
            )}
          </div>
          <div className={`font-display text-3xl font-bold ${
            item.status === "record" ? "text-amber-400" : 
            item.status === "ongoing" ? "text-secondary" : "gradient-text"
          }`}>
            {item.score}
          </div>
        </div>
      </div>
      
      {/* Timeline marker */}
      <div className={`hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 ${
        item.status === "record" ? "bg-amber-500 border-amber-400" :
        item.status === "ongoing" ? "bg-secondary border-secondary" : "bg-primary border-primary"
      }`} />
    </motion.div>
  );
};

const Academics = () => {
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
            <p className="text-primary font-display text-sm tracking-widest mb-4">
              MY JOURNEY
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Academic Timeline</span>
            </h1>
            <div className="neon-line max-w-xs mx-auto mb-8" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A complete record of my academic performance from nursery to present day.
            </p>
          </motion.div>

          {/* Schools at a glance */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-20"
          >
            <h2 className="font-display text-2xl font-bold text-center mb-8 gradient-text">
              Education
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.school}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="glass-card p-6 hover-glow"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
                      <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">{edu.period}</p>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {edu.school}
                      </h3>
                      <p className="text-primary text-sm">{edu.location}</p>
                      <p className="text-muted-foreground text-xs mt-1">{edu.board}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Grades over the years */}
          <div className="relative">
            {/* The timeline spine */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary" />
            
            <div className="space-y-8">
              {academicHistory.map((item, index) => (
                <TimelineItem key={item.grade} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Academics;
