import { Github, Mail, Phone, ArrowUp, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-primary/20 bg-gradient-to-b from-background to-background/80 backdrop-blur-xl overflow-hidden">
      {/* Animated top border */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, hsl(180 100% 50%), hsl(280 100% 60%), hsl(180 100% 50%), transparent)",
          backgroundSize: "200% 100%",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "200% 0%"],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute -top-20 left-1/4 w-40 h-40 bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute -top-10 right-1/4 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <motion.div 
              className="flex items-center gap-2 justify-center md:justify-start mb-3"
              whileHover={{ scale: 1.02 }}
            >
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="font-display text-lg font-bold gradient-text">MSB</span>
            </motion.div>
            <p className="text-muted-foreground text-sm">
              Mohammad Sajjad Baqri
            </p>
            <p className="text-muted-foreground/60 text-xs mt-1">
              Developer • Designer • Tech Enthusiast
            </p>
          </motion.div>
          
          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <p className="text-muted-foreground text-sm mb-4 font-display tracking-wider">CONNECT</p>
            <div className="flex items-center gap-6">
              <motion.a
                href="https://github.com/mohammadsajjadbaqri"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group"
                whileHover={{ scale: 1.3, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                <motion.div
                  className="absolute inset-0 bg-primary/40 rounded-full blur-xl"
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 1, scale: 3 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
              
              <motion.a
                href="mailto:sajjadba*****@gmail.com"
                className="relative group"
                whileHover={{ scale: 1.3, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Mail className="h-6 w-6 text-muted-foreground group-hover:text-secondary transition-colors duration-300" />
                <motion.div
                  className="absolute inset-0 bg-secondary/40 rounded-full blur-xl"
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 1, scale: 3 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
              
              <motion.span
                className="relative group cursor-pointer"
                whileHover={{ scale: 1.3, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Phone className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                <motion.div
                  className="absolute inset-0 bg-primary/40 rounded-full blur-xl"
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 1, scale: 3 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.span>
            </div>
          </motion.div>

          {/* Back to top */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex justify-center md:justify-end items-center"
          >
            <motion.div whileHover={{ y: -3 }}>
              <Button
                variant="ghost"
                size="lg"
                onClick={scrollToTop}
                className="group relative overflow-hidden rounded-full border border-primary/30 hover:border-primary/50"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                />
                <motion.div
                  whileHover={{ rotate: 360, y: -2 }}
                  transition={{ duration: 0.5 }}
                  className="relative z-10 flex items-center gap-2"
                >
                  <ArrowUp className="h-4 w-4 group-hover:text-primary transition-colors" />
                  <span className="text-sm font-display tracking-wider">TOP</span>
                </motion.div>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-muted-foreground/60 text-xs">
            © {new Date().getFullYear()} Mohammad Sajjad Baqri. All rights reserved.
          </p>
          <Button
            type="button"
            variant="link"
            size="sm"
            className="mt-1 h-auto p-1 text-muted-foreground/60 text-xs"
            onClick={() => window.dispatchEvent(new Event("open-privacy-preferences"))}
          >
            Privacy settings
          </Button>
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="absolute bottom-0 left-0 w-24 h-24 border-l border-b border-primary/10 rounded-tr-3xl" />
      <div className="absolute bottom-0 right-0 w-24 h-24 border-r border-b border-secondary/10 rounded-tl-3xl" />
    </footer>
  );
};
