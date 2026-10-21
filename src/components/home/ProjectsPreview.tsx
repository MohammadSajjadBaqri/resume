import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight } from "lucide-react";

const featuredProjects = [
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
              className={`glass-card p-6 hover-glow group block ${project.isDesign ? 'cursor-default' : ''}`}
              {...(!project.isDesign && {
                as: 'a',
                href: project.url,
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
            >
              {!project.isDesign ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="block">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-xs text-primary/70 font-display tracking-wider">{project.category}</span>
                      <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-primary/10 border border-primary/30 rounded text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </a>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-xs text-secondary/70 font-display tracking-wider">{project.category}</span>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-secondary/10 border border-secondary/30 rounded text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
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
