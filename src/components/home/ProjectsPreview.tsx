import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight } from "lucide-react";
import appPreview from "@/assets/upload/upload/apple1.png";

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

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mx-auto mb-8 max-w-5xl"
        >
          <Link to="/projects/agrisoter" className="group grid overflow-hidden border border-primary/30 bg-muted/20 transition-colors hover:border-primary/60 md:grid-cols-[220px_1fr]">
            <div className="flex h-48 items-center justify-center overflow-hidden bg-[#c9d8c0] md:h-full">
              <img src={appPreview} alt="Agrisoter mobile app concept" className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-8">
              <span className="font-display text-xs text-primary">FEATURED · CLIMATE-TECH</span>
              <div className="mt-2 flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold text-foreground">Agrisoter</h3>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">An AI-powered agriculture concept connecting soil readings and climate data to practical, localised guidance for farmers.</p>
              <span className="mt-4 text-xs text-primary">Oxford Saïd Burjeel Holdings Climate Change Challenge</span>
            </div>
          </Link>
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
