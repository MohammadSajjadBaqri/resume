import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { ExternalLink, Code, Globe, Briefcase } from "lucide-react";

const personalProjects = [
  {
    title: "Harry Potter Website",
    description: "The first ever HTML website I made. A tribute to learning web development.",
    url: "https://mohammadsajjadbaqri.github.io/harry-potter",
    tech: ["HTML", "CSS"],
    highlight: "First Project",
  },
  {
    title: "YouTube Downloader",
    description: "Second project to explore newly learnt web development skills.",
    url: "https://mohammadsajjadbaqri.github.io/download-youtube",
    tech: ["HTML", "CSS"],
  },
  {
    title: "Chef Abraham's Kitchen",
    description: "A website for an imaginary chef showcasing culinary creations.",
    url: "https://mohammadsajjadbaqri.github.io/chef-abrahams-kitchen",
    tech: ["HTML", "CSS"],
  },
  {
    title: "Flash Motorcycles",
    description: "A really beautiful website for a motorcycle company with modern design elements.",
    url: "https://mohammadsajjadbaqri.github.io/flash-motorcycles",
    tech: ["HTML", "CSS"],
    highlight: "Featured",
  },
  {
    title: "Soft Droom",
    description: "Beautiful website design for a soft drinks company.",
    url: "https://mohammadsajjadbaqri.github.io/soft-droom",
    tech: ["HTML", "CSS"],
    highlight: "Featured",
  },
  {
    title: "Books Online",
    description: "Beautiful website for an online library with elegant design.",
    url: "https://mohammadsajjadbaqri.github.io/books-online",
    tech: ["HTML", "CSS"],
    highlight: "Featured",
  },
];

const professionalProjects = [
  {
    title: "QuranTV.in",
    description: "Religious educational website for WE&WT trust",
    url: "https://qurantv.in",
    tech: ["WordPress"],
  },
  {
    title: "WelayatTV.in",
    description: "Educational platform for the trust",
    url: "https://welayattv.in",
    tech: ["WordPress"],
  },
  {
    title: "ShiaKids.in",
    description: "Children's educational content platform",
    url: "https://shiakids.in",
    tech: ["WordPress"],
  },
  {
    title: "ISAWAL.com",
    description: "Religious resource website",
    url: "https://isawal.com",
    tech: ["WordPress"],
  },
  {
    title: "ImamAli.in",
    description: "Educational and spiritual resource",
    url: "https://imamali.in",
    tech: ["WordPress"],
  },
  {
    title: "ShiaBooks.in",
    description: "Online library for religious texts",
    url: "https://shiabooks.in",
    tech: ["WordPress"],
  },
];

const otherProjects = [
  {
    title: "Java Calculator Apps",
    description: "Multiple Java applications for calculations: feet to cm converter, calculator, word counter, etc.",
    tech: ["Java"],
  },
  {
    title: "Windows 11 Wallpapers",
    description: "Custom wallpapers designed using graphic design skills in Adobe Photoshop.",
    tech: ["Photoshop"],
  },
  {
    title: "Religious Posters",
    description: "Designed religious posters for WE&WT trust for learning and practice.",
    tech: ["Photoshop"],
  },
];

const ProjectCard = ({ project, index }: { project: typeof personalProjects[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.a
      ref={ref}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-6 hover-glow group block relative overflow-hidden"
    >
      {project.highlight && (
        <div className="absolute top-0 right-0 px-3 py-1 bg-primary/20 text-primary text-xs font-display rounded-bl-lg">
          {project.highlight}
        </div>
      )}
      
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors pr-20">
          {project.title}
        </h3>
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
    </motion.a>
  );
};

const Projects = () => {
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
              MY PORTFOLIO
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Projects & Work</span>
            </h1>
            <div className="neon-line max-w-xs mx-auto mb-8" />
          </motion.div>

          {/* Personal Projects */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/30">
                <Code className="h-5 w-5 text-primary" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Personal Projects
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {personalProjects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </motion.div>

          {/* Professional Work */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-secondary/10 border border-secondary/30">
                <Briefcase className="h-5 w-5 text-secondary" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Professional Work (WE&WT Trust)
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {professionalProjects.map((project, index) => (
                <motion.a
                  key={project.title}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 hover-glow group block border-secondary/20"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-secondary transition-colors">
                      {project.title}
                    </h3>
                    <Globe className="h-4 w-4 text-muted-foreground group-hover:text-secondary transition-colors" />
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
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Other Projects */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-muted border border-border">
                <Code className="h-5 w-5 text-muted-foreground" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Other Projects
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card-subtle p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-muted border border-border rounded text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
