import { Github, Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";

export const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-muted-foreground text-sm"
          >
            © {new Date().getFullYear()} Mohammad Sajjad Baqri. All rights reserved.
          </motion.p>
          
          <div className="flex items-center gap-4">
            <motion.a
              href="https://github.com/mohammadsajjadbaqri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              whileHover={{ scale: 1.1, y: -2 }}
            >
              <Github className="h-5 w-5" />
            </motion.a>
            <motion.a
              href="mailto:sajjadba*****@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              whileHover={{ scale: 1.1, y: -2 }}
            >
              <Mail className="h-5 w-5" />
            </motion.a>
            <motion.span
              className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              whileHover={{ scale: 1.1, y: -2 }}
            >
              <Phone className="h-5 w-5" />
            </motion.span>
          </div>
        </div>
      </div>
    </footer>
  );
};
