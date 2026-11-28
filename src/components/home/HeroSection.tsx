import { motion } from "framer-motion";
import { Github, Mail, ChevronDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import profileImage from "@/assets/profile.png";

const resumeUrl = `${import.meta.env.BASE_URL}files/mohammad-sajjad-baqri-resume.pdf`;

export const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Keep the hero glow moving */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: "linear-gradient(135deg, hsl(280 100% 60% / 0.2), hsl(180 100% 50% / 0.2), hsl(200 100% 60% / 0.2))",
          backgroundSize: "400% 400%",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* A few particles drifting around */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              background: i % 2 === 0 ? "hsl(180, 100%, 50%)" : "hsl(280, 100%, 60%)",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.9, 0.2],
              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Extra shapes on the right */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:block overflow-hidden">
        {/* A little hex-grid texture */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="hex" width="20" height="23" patternUnits="userSpaceOnUse" patternTransform="scale(0.5)">
              <polygon points="10,1 19,6 19,17 10,22 1,17 1,6" fill="none" stroke="hsl(180, 100%, 50%)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hex)" />
        </svg>
        
        {/* Shapes drifting in the background */}
        <motion.div
          className="absolute top-1/4 right-10 w-32 h-32 border border-primary/30 rounded-2xl"
          animate={{ 
            rotate: [0, 90, 180, 270, 360],
            scale: [1, 1.1, 1, 0.9, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ boxShadow: "0 0 30px hsl(180 100% 50% / 0.2)" }}
        />
        <motion.div
          className="absolute top-1/2 right-32 w-20 h-20 border border-secondary/30 rounded-full"
          animate={{ 
            y: [0, -50, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ boxShadow: "0 0 25px hsl(280 100% 60% / 0.2)" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-16 w-24 h-24"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-full h-full border border-primary/20 transform rotate-45" 
            style={{ boxShadow: "0 0 20px hsl(180 100% 50% / 0.15)" }} />
        </motion.div>
        
        {/* Soft glow effects */}
        <motion.div
          className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full"
          style={{ background: "radial-gradient(circle, hsl(180 100% 50% / 0.15) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/3 right-10 w-32 h-32 rounded-full"
          style={{ background: "radial-gradient(circle, hsl(280 100% 60% / 0.15) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />

        {/* Quick light streaks */}
        <motion.div
          className="absolute top-1/2 right-0 w-48 h-px bg-gradient-to-l from-primary/50 to-transparent"
          animate={{ scaleX: [0, 1, 0], x: [0, -50, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-2/3 right-0 w-32 h-px bg-gradient-to-l from-secondary/50 to-transparent"
          animate={{ scaleX: [0, 1, 0], x: [0, -30, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Give the profile pic a little depth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative perspective-1000"
          >
            <div className="relative">
              {/* Neon rings with a slow pulse */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-2xl border border-primary/30"
                  style={{
                    inset: -10 - i * 15,
                    filter: `blur(${i * 2}px)`,
                  }}
                  animate={{
                    opacity: [0.2, 0.5, 0.2],
                    scale: [1, 1.02, 1],
                  }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}

              {/* Soft glow behind the image */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/40 via-secondary/20 to-primary/40 rounded-2xl blur-3xl"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Let the image float with a gentle 3D tilt */}
              <motion.div
                className="relative w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden"
                style={{
                  border: "2px solid hsl(180 100% 50% / 0.5)",
                  boxShadow: "0 0 40px hsl(180 100% 50% / 0.3), inset 0 0 60px hsl(180 100% 50% / 0.1)",
                }}
                animate={{
                  y: [0, -15, 0],
                  rotateY: [0, 5, 0, -5, 0],
                }}
                transition={{
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  rotateY: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 10,
                  transition: { duration: 0.3 },
                }}
              >
                <img
                  src={profileImage}
                  alt="Mohammad Sajjad Baqri"
                  className="w-full h-full object-cover"
                />
                {/* A quick holo-style shine */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(135deg, transparent 40%, hsl(180 100% 50% / 0.1) 50%, transparent 60%)",
                    backgroundSize: "200% 200%",
                  }}
                  animate={{
                    backgroundPosition: ["200% 200%", "-200% -200%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                {/* Fade out the bottom edge */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              </motion.div>

              {/* A few HUD-style accents */}
              <motion.div
                className="absolute -top-6 -right-6 w-12 h-12 border-2 border-primary/50 rounded-lg"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute inset-1 border border-primary/30 rounded" />
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -left-4 w-8 h-8 bg-secondary/30 rounded-full"
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-1/2 -right-8 w-16 h-px bg-gradient-to-r from-primary to-transparent"
                animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </div>
          </motion.div>

          {/* Intro, quick summary, and links */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-primary font-display text-sm tracking-widest mb-4">
                WELCOME TO MY PORTFOLIO
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
            >
              <span className="text-foreground">Hi, I am </span>
              <br />
              <span className="gradient-text">Mohammad</span>
              <br />
              <span className="gradient-text-secondary">Sajjad Baqri</span>
            </motion.h1>

            {/* The short version of me */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-6 text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl text-center lg:text-left"
            >
              Aspiring Tech Entrepreneur and Computer Science applicant with a strong
              background in competitive programming, full-stack web development, and
              executive student leadership. Record-breaking academic achiever (99% ICSE
              Class 10) seeking to leverage deep software skills and business acumen at
              the undergraduate level.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-primary/80 text-sm font-display tracking-wider mb-8"
            >
              ICSE Record Breaker — 99% | All India Rank 1 in Multiple Subjects
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Button variant="cyber" size="lg" asChild className="group">
                <a href="https://github.com/mohammadsajjadbaqri" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                  GitHub
                </a>
              </Button>
              <Button variant="glow" size="lg" asChild className="group">
                <Link to="/contact">
                  <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Contact Me
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="group border-primary/50 hover:bg-primary/10">
                  <a href={resumeUrl} download="Mohammad_Sajjad_Baqri_Resume.pdf">
                  <Download className="mr-2 h-5 w-5 group-hover:translate-y-0.5 transition-transform" />
                  Resume
                </a>
              </Button>
            </motion.div>
          </div>
        </div>

      </div>

      {/* A small nudge to keep scrolling */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center text-muted-foreground"
        >
          <span className="text-xs font-display tracking-wider mb-2">SCROLL</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
};
