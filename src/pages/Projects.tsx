import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { ExternalLink, Code, Globe, Briefcase, Coffee, Download } from "lucide-react";
import agrisoterPreview from "@/assets/upload/upload/apple1.png";

const htmlProjects = [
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

const javaProjects = [
  {
    title: "Feet to Centimeter Converter Pro",
    description: "Java application for converting feet measurements to centimeters.",
    url: "https://mohammadsajjadbaqri.github.io/java/Feet%20to%20Centimeter%20Changer%20Pro%20-%20By%20Mohammad%20Sajjad%20Baqri.zip",
    tech: ["Java"],
    type: "download",
  },
  {
    title: "Simple Calculator",
    description: "A functional calculator application built with Java.",
    url: "https://mohammadsajjadbaqri.github.io/java/Simple%20Calculator%20-%20By%20Mohammad%20Sajjad%20Baqri.zip",
    tech: ["Java"],
    type: "download",
  },
  {
    title: "Word Counter Pro",
    description: "Application to count words, characters and analyze text.",
    url: "https://mohammadsajjadbaqri.github.io/java/Word%20Counter%20Pro%20-%20By%20Mohammad%20Sajjad%20Baqri.zip",
    tech: ["Java"],
    type: "download",
  },
  {
    title: "Pound to Kilogram Converter",
    description: "Unit conversion application for weight measurements.",
    url: "https://mohammadsajjadbaqri.github.io/java/Pound%20To%20Kilo%20Gram%20Converter%20-%20By%20Mohammad%20Sajjad%20Baqri.zip",
    tech: ["Java"],
    type: "download",
  },
];

const professionalProjects = [
  { title: "Quran TV", description: "Religious educational streaming platform", url: "https://qurantv.in", tech: ["WordPress"] },
  { title: "Welayat TV", description: "Educational video content platform", url: "https://welayattv.in", tech: ["WordPress"] },
  { title: "Shia Kids", description: "Children's Islamic educational content", url: "https://shiakids.in", tech: ["WordPress"] },
  { title: "Isawal", description: "Islamic Q&A and resource website", url: "https://isawal.com", tech: ["WordPress"] },
  { title: "Imam Ali", description: "Website about Imam Ali's life and teachings", url: "https://imamali.in", tech: ["WordPress"] },
  { title: "Imam Husain", description: "Website about Imam Husain's life and legacy", url: "https://imamhusain.in", tech: ["WordPress"] },
  { title: "Shia Books", description: "Online library for Islamic texts", url: "https://shiabooks.in", tech: ["WordPress"] },
];

const otherProjects = [
  { title: "Windows 11 Wallpapers", description: "Custom wallpapers designed using graphic design skills in Adobe Photoshop.", tech: ["Photoshop"] },
  { title: "Religious Posters", description: "Designed religious posters for WE&WT trust for learning and practice.", tech: ["Photoshop"] },
];

const ProjectCard = ({ project, index }: { project: typeof htmlProjects[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isHovered, setIsHovered] = useState(false);
  const [tiltStyle, setTiltStyle] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    setTiltStyle({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTiltStyle({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.a
      ref={ref}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{
        transform: `perspective(1000px) rotateX(${tiltStyle.rotateX}deg) rotateY(${tiltStyle.rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
      className="glass-card p-6 group block relative overflow-hidden transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "linear-gradient(135deg, hsl(180 100% 50% / 0.3), hsl(280 100% 60% / 0.3))",
          padding: "1px",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "xor",
          WebkitMaskComposite: "xor",
        }}
      />
      
      <motion.div
        className="absolute inset-0 rounded-xl"
        animate={{
          boxShadow: isHovered 
            ? "0 0 40px hsl(180 100% 50% / 0.3), inset 0 0 30px hsl(180 100% 50% / 0.1)" 
            : "0 0 0px transparent",
        }}
        transition={{ duration: 0.3 }}
      />

      {project.highlight && (
        <motion.div 
          className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-r from-primary/30 to-secondary/30 text-primary text-xs font-display rounded-bl-lg border-l border-b border-primary/30"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {project.highlight}
        </motion.div>
      )}
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors pr-20">
            {project.title}
          </h3>
          <motion.div animate={{ x: isHovered ? 5 : 0 }} transition={{ duration: 0.2 }}>
            <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </motion.div>
        </div>
        <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <motion.span
              key={tech}
              className="px-2 py-1 text-xs bg-primary/10 border border-primary/30 rounded text-primary"
              whileHover={{ scale: 1.1 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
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
            <motion.p 
              className="text-primary font-display text-sm tracking-widest mb-4"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              MY PORTFOLIO
            </motion.p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Projects & Work</span>
            </h1>
            <motion.div 
              className="neon-line max-w-xs mx-auto mb-8"
              animate={{ scaleX: [0, 1] }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.div>

          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mb-16">
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-sm border border-primary/30 bg-primary/10 p-2 text-primary">01</div>
              <h2 className="font-display text-2xl font-bold text-foreground">Climate projects</h2>
            </div>
            <div className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">
              <Link to="/projects/agrisoter" className="group grid overflow-hidden border border-primary/30 bg-muted/20 transition-colors hover:border-primary/60 sm:grid-cols-[180px_1fr]">
                <div className="flex h-44 items-center justify-center overflow-hidden bg-[#c9d8c0] sm:h-full">
                  <img src={agrisoterPreview} alt="Agrisoter mobile app prototype" className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-col justify-center p-5">
                  <span className="font-display text-xs text-primary">FEATURED PROPOSAL</span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground group-hover:text-primary">Agrisoter</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">AI-powered climate-resilient agriculture, developed for the Oxford Saïd Burjeel Holdings Climate Change Challenge.</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm text-primary">Explore project <ExternalLink className="h-4 w-4" /></span>
                </div>
              </Link>
              <Link to="/projects/aerovictors" className="group flex flex-col justify-between border border-border/60 p-6 transition-colors hover:border-primary/40">
                <div>
                  <span className="font-display text-xs text-muted-foreground">COLLABORATIVE PROJECT</span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground group-hover:text-primary">Aerovictors</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">A team concept for the Oxford Climate Change Challenge.</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground group-hover:text-primary">View presentation <ExternalLink className="h-4 w-4" /></span>
              </Link>
            </div>
          </motion.section>

          {/* HTML Projects */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <motion.div className="p-2 rounded-lg bg-primary/10 border border-primary/30" whileHover={{ scale: 1.1, rotate: 5 }}>
                <Globe className="h-5 w-5 text-primary" />
              </motion.div>
              <h2 className="font-display text-2xl font-bold text-foreground">HTML/CSS Websites</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {htmlProjects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </motion.div>

          {/* Java Projects */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <motion.div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30" whileHover={{ scale: 1.1, rotate: -5 }}>
                <Coffee className="h-5 w-5 text-amber-400" />
              </motion.div>
              <h2 className="font-display text-2xl font-bold text-foreground">Java Applications</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {javaProjects.map((project, index) => (
                <motion.a
                  key={project.title}
                  href={project.url}
                  download
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="glass-card p-6 group block border-amber-500/20 hover:border-amber-500/50 hover:shadow-[0_0_30px_hsl(45_100%_50%/0.2)] transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display text-base font-semibold text-foreground group-hover:text-amber-400 transition-colors">
                      {project.title}
                    </h3>
                    <Download className="h-4 w-4 text-muted-foreground group-hover:text-amber-400 transition-colors" />
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 text-xs bg-amber-500/10 border border-amber-500/30 rounded text-amber-400">
                      Java
                    </span>
                    <span className="px-2 py-1 text-xs bg-muted border border-border rounded text-muted-foreground">
                      Download
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Professional Work */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <motion.div className="p-2 rounded-lg bg-secondary/10 border border-secondary/30" whileHover={{ scale: 1.1, rotate: -5 }}>
                <Briefcase className="h-5 w-5 text-secondary" />
              </motion.div>
              <h2 className="font-display text-2xl font-bold text-foreground">Professional Work (WE&WT Trust)</h2>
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
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="glass-card p-6 group block border-secondary/20 hover:border-secondary/50 hover:shadow-[0_0_30px_hsl(280_100%_60%/0.2)] transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-secondary transition-colors">
                      {project.title}
                    </h3>
                    <Globe className="h-4 w-4 text-muted-foreground group-hover:text-secondary transition-colors" />
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-2 py-1 text-xs bg-secondary/10 border border-secondary/30 rounded text-secondary">
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Other Projects */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <div className="flex items-center gap-3 mb-8">
              <motion.div className="p-2 rounded-lg bg-muted border border-border" whileHover={{ scale: 1.1 }}>
                <Code className="h-5 w-5 text-muted-foreground" />
              </motion.div>
              <h2 className="font-display text-2xl font-bold text-foreground">Other Projects</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card-subtle p-6 hover:border-primary/30 transition-all duration-300"
                >
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-2 py-1 text-xs bg-muted border border-border rounded text-muted-foreground">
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
