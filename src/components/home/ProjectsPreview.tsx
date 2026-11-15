import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight } from "lucide-react";

const featuredProjects = [
  {
    title: "Agrisoter",
    description: "AI-powered climate-resilient agriculture concept developed for the Oxford climate challenge",
    url: "/projects/agrisoter",
    tech: ["AI", "Agriculture"],
    category: "Featured · Climate-tech",
    highlight: "Featured",
    isInternal: true,
  },
  {
    title: "Flash Motorcycles",
    description: "A beautiful website for a motorcycle company with modern design",
    url: "https://mohammadsajjadbaqri.github.io/flash-motorcycles",
    tech: ["HTML", "CSS"],
    category: "Personal",
  },
  {
    title: "Quran TV",
    description: "Religious educational streaming platform for WE&WT Trust",
    url: "https://qurantv.in",
    tech: ["WordPress"],
    category: "Professional",
  },
  {
    title: "Graphic Design Work",
    description: "Numerous graphics, posters, thumbnails & Windows 11 wallpapers",
    url: "#",
    tech: ["Photoshop"],
    category: "Design",
    isDesign: true,
  },
];

export const ProjectsPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display text-sm tracking-widest mb-4">
            MY WORK
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="neon-line max-w-xs mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={project.isDesign ? undefined : { y: -7, scale: 1.02 }}
              className={`glass-card p-6 hover-glow group relative overflow-hidden transition-all duration-300 ${project.isDesign ? 'cursor-default' : ''}`}
            >
              {project.highlight && (
                <motion.span
                  className="absolute right-0 top-0 rounded-bl-lg border-b border-l border-primary/30 bg-gradient-to-r from-primary/30 to-secondary/30 px-3 py-1 font-display text-xs text-primary"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {project.highlight}
                </motion.span>
              )}
              {(() => {
                const content = (
                  <>
                    <div className="mb-4 flex items-center justify-between gap-3 pr-16">
                      <div>
                        <span className="font-display text-xs tracking-wider text-primary/70">{project.category}</span>
                        <h3 className="font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">{project.title}</h3>
                      </div>
                      {project.isInternal ? <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" /> : <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />}
                    </div>
                    <p className="mb-4 text-sm text-muted-foreground">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => <span key={tech} className="rounded border border-primary/30 bg-primary/10 px-2 py-1 text-xs text-primary">{tech}</span>)}
                    </div>
                  </>
                );

                if (project.isDesign) return <div>{content}</div>;
                if (project.isInternal) return <Link to={project.url} className="block h-full">{content}</Link>;
                return <a href={project.url} target="_blank" rel="noopener noreferrer" className="block h-full">{content}</a>;
              })()}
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
            <Link to="/projects">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
