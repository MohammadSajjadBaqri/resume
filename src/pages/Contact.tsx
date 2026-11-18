import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Mail, Phone, Github, MapPin, Send } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "sajjadba*****@gmail.com",
    href: "mailto:sajjadba*****@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "********76",
    href: "#",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "mohammadsajjadbaqri",
    href: "https://github.com/mohammadsajjadbaqri",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Lucknow, India",
    href: "#",
  },
];

const Contact = () => {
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
              GET IN TOUCH
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Contact Me</span>
            </h1>
            <div className="neon-line max-w-xs mx-auto mb-8" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Have a question or want to work together? Feel free to reach out!
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Ways to reach me */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="font-display text-2xl font-bold text-foreground mb-8">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="glass-card p-4 hover-glow flex items-center gap-4 group block"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">{item.label}</p>
                      <p className="text-foreground font-medium group-hover:text-primary transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Languages I use */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mt-8"
              >
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Languages I Speak
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { lang: "English", skills: "R/W/S" },
                    { lang: "Hindi", skills: "R/S" },
                    { lang: "Urdu", skills: "R/W/S" },
                    { lang: "Persian", skills: "R/W/S" },
                    { lang: "Arabic", skills: "R" },
                  ].map((item) => (
                    <span
                      key={item.lang}
                      className="px-3 py-2 text-sm bg-primary/10 border border-primary/30 rounded-lg text-foreground"
                    >
                      {item.lang}
                      <span className="text-muted-foreground text-xs ml-1">({item.skills})</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Send a note */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="font-display text-2xl font-bold text-foreground mb-8 flex items-center gap-2">
                <Send className="h-6 w-6 text-primary" />
                Send a Message
              </h2>
              
              <div className="glass-card p-6 hover-glow overflow-hidden">
                <iframe
                  src="https://docs.google.com/forms/d/e/1FAIpQLSefplIB41uJ7iyIXy8oy5jL0yo0Birn9Juq6HuJ5s31c2znzw/viewform?embedded=true"
                  width="100%"
                  height="700"
                  frameBorder="0"
                  marginHeight={0}
                  marginWidth={0}
                  className="rounded-lg"
                  style={{ background: "transparent" }}
                >
                  Loading...
                </iframe>
                
                {/* In case the form doesn't load */}
                <p className="text-muted-foreground text-sm mt-4 text-center">
                  If the form doesn't load, please contact me directly via email.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
