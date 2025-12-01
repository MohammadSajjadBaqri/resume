import { Github, Mail, Phone, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-primary/20 bg-background/50 backdrop-blur-sm overflow-hidden">
      {/* Top neon line with pulse */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Mohammad Sajjad Baqri
            </p>
            <p className="text-muted-foreground/50 text-xs mt-1">
              Built with passion & code
            </p>
          </motion.div>
          
          {/* Social icons */}
          <div className="flex items-center gap-6">
            <motion.a
              href="https://github.com/mohammadsajjadbaqri"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              <Github className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <motion.div
                className="absolute inset-0 bg-primary/30 rounded-full blur-lg"
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 1, scale: 2 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            
            <motion.a
              href="mailto:sajjadba*****@gmail.com"
              className="relative group"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              <Mail className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <motion.div
                className="absolute inset-0 bg-primary/30 rounded-full blur-lg"
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 1, scale: 2 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            
            <motion.span
              className="relative group cursor-pointer"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              <Phone className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <motion.div
                className="absolute inset-0 bg-primary/30 rounded-full blur-lg"
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 1, scale: 2 }}
                transition={{ duration: 0.3 }}
              />
            </motion.span>
          </div>

          {/* Back to top button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={scrollToTop}
              className="group relative"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <ArrowUp className="h-5 w-5 group-hover:text-primary transition-colors" />
              </motion.div>
              <motion.div
                className="absolute inset-0 bg-primary/20 rounded-lg"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Bottom decorative elements */}
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
    </footer>
  );
};
