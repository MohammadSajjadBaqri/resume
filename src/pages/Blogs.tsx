import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const blogs = [
  {
    id: 1,
    title: "About Me: A Journey of Learning",
    excerpt: "From the streets of Qom, Iran to Lucknow, India - my story of growth, learning, and endless curiosity in the world of technology and beyond.",
    date: "December 1, 2025",
    readTime: "5 min read",
    category: "Personal",
    content: `
      Born on December 16, 2008, my journey has been anything but ordinary. My early years were spent in Qom, Iran, 
      where I attended Tawheed School for Foreign Students. This multicultural environment shaped my ability to speak 
      multiple languages - English, Hindi, Urdu, Persian, and even read Arabic.

      Moving to India for Class 5, I joined Unity College, Lucknow, where I discovered my passion for technology. 
      Starting with HTML and CSS at age 12, I quickly expanded into Java programming, WordPress development, 
      and graphic design.

      My academic journey has been marked by consistent excellence, culminating in a school record-breaking 99% 
      in my ICSE Class 10 boards. But numbers don't tell the whole story - it's the late nights debugging code, 
      the early mornings reading about AI, and the countless hours learning new skills that truly define who I am.

      Today, as the President of the English Literary Club and a founding member of the AI Club at Unity College, 
      I continue to push boundaries and inspire others to do the same.
    `,
  },
  {
    id: 2,
    title: "Why I Started Coding at 12",
    excerpt: "The story of how a curious 12-year-old discovered the magic of HTML and CSS, and how that spark ignited a lifelong passion for programming.",
    date: "November 15, 2025",
    readTime: "4 min read",
    category: "Technology",
    content: `
      It all started with a simple question: "How do websites work?"

      In Class 6, while most of my peers were focused on video games, I found myself fascinated by the 
      structure behind the websites I visited daily. That curiosity led me to my first HTML tutorial, 
      and I was hooked.

      My first project was a Harry Potter tribute website - simple, basic, but entirely mine. 
      The feeling of typing code and watching it transform into a visual webpage was magical. 
      It felt like learning a new language that could create anything.

      From there, I dove into Skillshare courses, learning advanced CSS and responsive design. 
      By Class 9, I was building WordPress sites for real organizations. 

      The lesson? Start with curiosity, not expertise. Every expert was once a beginner who refused to give up.
    `,
  },
  {
    id: 3,
    title: "Breaking Records: The ICSE Journey",
    excerpt: "What it took to score 99% in ICSE boards and break my school's historical record - strategies, mindset, and lessons learned.",
    date: "October 28, 2025",
    readTime: "6 min read",
    category: "Education",
    content: `
      When I walked out of my last ICSE board exam, I felt a mix of relief and uncertainty. 
      But when the results came - 99% with perfect scores in multiple subjects - 
      I knew all the preparation had paid off.

      Here's what worked for me:

      1. **Consistent Study Schedule**: Not last-minute cramming, but daily revision from the start of the year.
      
      2. **Understanding Over Memorizing**: I focused on understanding concepts deeply rather than rote learning.
      
      3. **Practice Papers**: Solving previous years' papers helped me understand the exam pattern.
      
      4. **Balanced Approach**: I didn't neglect any subject, giving equal attention to all.
      
      5. **Health First**: Adequate sleep and regular breaks kept my mind sharp.

      The record was a bonus - the real achievement was the discipline and knowledge I gained along the way.
    `,
  },
];

const Blogs = () => {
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
              MY THOUGHTS
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Blog Posts</span>
            </h1>
            <div className="neon-line max-w-xs mx-auto mb-8" />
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
                className="glass-card p-8 hover-glow group"
              >
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <span className="px-3 py-1 text-xs bg-primary/10 border border-primary/30 rounded-full text-primary font-display">
                    {blog.category}
                  </span>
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

                <div className="prose prose-invert prose-sm max-w-none text-muted-foreground/80 mb-6 line-clamp-4">
                  {blog.content.split('\n').slice(0, 3).join(' ')}...
                </div>

                <Button variant="ghost" className="group/btn">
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
    </Layout>
  );
};

export default Blogs;
