import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Calendar, Clock, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const blogs = [
  {
    id: 1,
    title: "About Me: A Journey of Learning",
    excerpt: "From the streets of Qom, Iran to Lucknow, India - my story of growth, learning, and endless curiosity in the world of technology and beyond.",
    date: "December 1, 2025",
    readTime: "5 min read",
    category: "Personal",
    content: `Born on December 16, 2008, my journey has been anything but ordinary. My early years were spent in Qom, Iran, where I attended Tawheed School for Foreign Students. This multicultural environment shaped my ability to speak multiple languages - English, Hindi, Urdu, Persian, and even read Arabic.

Moving to India for Class 5, I joined Unity College, Lucknow, where I discovered my passion for technology. Starting with HTML and CSS at age 12, I quickly expanded into Java programming, WordPress development, and graphic design.

My academic journey has been marked by consistent excellence, culminating in a school record-breaking 99% in my ICSE Class 10 boards. But numbers don't tell the whole story - it's the late nights debugging code, the early mornings reading about AI, and the countless hours learning new skills that truly define who I am.

Today, as the President of the English Literary Club and a founding member of the AI Club at Unity College, I continue to push boundaries and inspire others to do the same.

The journey from Iran to India wasn't just geographical - it was a journey of discovering my passions, honing my skills, and building a foundation for a future in technology. Every challenge faced, every skill learned, and every achievement earned has been a stepping stone towards becoming the person I am today.

Looking ahead, I'm excited about exploring more advanced programming concepts, diving deeper into AI and machine learning, and continuing to create projects that make a difference.`,
  },
  {
    id: 2,
    title: "Why I Started Coding at 12",
    excerpt: "The story of how a curious 12-year-old discovered the magic of HTML and CSS, and how that spark ignited a lifelong passion for programming.",
    date: "November 15, 2025",
    readTime: "4 min read",
    category: "Technology",
    content: `It all started with a simple question: "How do websites work?"

In Class 6, while most of my peers were focused on video games, I found myself fascinated by the structure behind the websites I visited daily. That curiosity led me to my first HTML tutorial, and I was hooked.

My first project was a Harry Potter tribute website - simple, basic, but entirely mine. The feeling of typing code and watching it transform into a visual webpage was magical. It felt like learning a new language that could create anything.

From there, I dove into Skillshare courses, learning advanced CSS and responsive design. By Class 9, I was building WordPress sites for real organizations.

The beauty of coding isn't just in the technical skills - it's in the problem-solving mindset it develops. Every bug is a puzzle to solve. Every feature is a creative challenge. Every project is an opportunity to learn something new.

What started as curiosity has now become a defining part of who I am. The journey from that first "Hello World" to building full websites for organizations has been incredible, and I'm just getting started.

The lesson? Start with curiosity, not expertise. Every expert was once a beginner who refused to give up.`,
  },
  {
    id: 3,
    title: "Breaking Records: The ICSE Journey",
    excerpt: "What it took to score 99% in ICSE boards and break my school's historical record - strategies, mindset, and lessons learned.",
    date: "October 28, 2025",
    readTime: "6 min read",
    category: "Education",
    content: `When I walked out of my last ICSE board exam, I felt a mix of relief and uncertainty. But when the results came - 99% with perfect scores in multiple subjects - I knew all the preparation had paid off.

Here's what worked for me:

**1. Consistent Study Schedule**
Not last-minute cramming, but daily revision from the start of the year. I created a timetable that balanced all subjects equally, ensuring no topic was left untouched.

**2. Understanding Over Memorizing**
I focused on understanding concepts deeply rather than rote learning. This approach helped me tackle unexpected questions in the exam with confidence.

**3. Practice Papers**
Solving previous years' papers helped me understand the exam pattern. I treated each practice session like the real exam, timing myself and reviewing mistakes thoroughly.

**4. Balanced Approach**
I didn't neglect any subject, giving equal attention to all. Even subjects I found challenging received dedicated time slots.

**5. Health First**
Adequate sleep and regular breaks kept my mind sharp. I maintained a healthy routine - 7-8 hours of sleep, regular meals, and short breaks every hour of study.

**6. Perfect Scores**
Achieving 100 marks in History, Civics & Geography, Urdu, Chemistry, and Biology wasn't about being perfect - it was about thorough preparation and attention to detail.

The record was a bonus - the real achievement was the discipline and knowledge I gained along the way. The strategies that helped me aren't secrets - they're fundamentals executed consistently.`,
  },
];

const Blogs = () => {
  const [expandedBlog, setExpandedBlog] = useState<number | null>(null);

  const selectedBlog = blogs.find(b => b.id === expandedBlog);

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
              MY THOUGHTS
            </motion.p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Blog Posts</span>
            </h1>
            <motion.div 
              className="neon-line max-w-xs mx-auto mb-8"
              animate={{ scaleX: [0, 1] }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Sharing my experiences, learnings, and insights on technology, education, and personal growth.
            </p>
          </motion.div>

          {/* Blog Grid */}
          <div className="max-w-4xl mx-auto space-y-8">
            {blogs.map((blog, index) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.01, y: -5 }}
                className="glass-card p-8 hover:shadow-[0_0_40px_hsl(180_100%_50%/0.15)] transition-all duration-300 group cursor-pointer"
                onClick={() => setExpandedBlog(blog.id)}
              >
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <motion.span 
                    className="px-3 py-1 text-xs bg-primary/10 border border-primary/30 rounded-full text-primary font-display"
                    whileHover={{ scale: 1.05 }}
                  >
                    {blog.category}
                  </motion.span>
                  <div className="flex items-center gap-4 text-muted-foreground text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {blog.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {blog.readTime}
                    </span>
                  </div>
                </div>

                <h2 className="font-display text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {blog.title}
                </h2>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {blog.excerpt}
                </p>

                <Button variant="ghost" className="group/btn pointer-events-none">
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </motion.article>
            ))}
          </div>

          {/* Coming Soon */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-muted-foreground font-display">
              More articles coming soon...
            </p>
          </motion.div>
        </div>
      </section>

      {/* Expanded Blog Modal */}
      <AnimatePresence>
        {expandedBlog && selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setExpandedBlog(null)}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto glass-card p-8 md:p-12"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <motion.button
                className="absolute top-4 right-4 p-2 rounded-lg bg-muted/50 hover:bg-primary/20 transition-colors group"
                onClick={() => setExpandedBlog(null)}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
              </motion.button>

              {/* Blog header */}
              <div className="mb-8">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <span className="px-3 py-1 text-xs bg-primary/10 border border-primary/30 rounded-full text-primary font-display">
                    {selectedBlog.category}
                  </span>
                  <div className="flex items-center gap-4 text-muted-foreground text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {selectedBlog.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {selectedBlog.readTime}
                    </span>
                  </div>
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-bold gradient-text mb-4">
                  {selectedBlog.title}
                </h1>
                <div className="neon-line max-w-xs" />
              </div>

              {/* Blog content */}
              <div className="prose prose-invert prose-lg max-w-none">
                {selectedBlog.content.split('\n\n').map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="text-muted-foreground leading-relaxed mb-4"
                  >
                    {paragraph.startsWith('**') ? (
                      <strong className="text-foreground">
                        {paragraph.replace(/\*\*/g, '')}
                      </strong>
                    ) : (
                      paragraph
                    )}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Blogs;
