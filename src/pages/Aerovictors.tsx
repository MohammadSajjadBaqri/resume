import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PresentationEmbed } from "@/components/projects/PresentationEmbed";
import { RegionGatedVideo } from "@/components/projects/RegionGatedVideo";

const Aerovictors = () => (
  <Layout>
    <main>
      <motion.section initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }} className="relative overflow-hidden border-b border-border/50 py-16 md:py-20">
        <motion.div className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-transparent via-primary to-secondary" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.15 }} />
        <div className="container mx-auto max-w-5xl px-4">
          <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <motion.p initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="mb-3 font-display text-sm text-primary">COLLABORATIVE CLIMATE-TECH PROJECT</motion.p>
          <motion.h1 initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.18 }} className="font-display text-4xl font-bold text-foreground [text-shadow:0_0_28px_hsl(var(--primary)/0.2)] md:text-5xl">Aerovictors</motion.h1>
          <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
            A collaborative concept developed for the Oxford Climate Change Challenge. Explore the original presentation and team pitch below.
          </p>
        </div>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.58 }} className="py-12">
        <div className="container mx-auto max-w-5xl px-4">
          <PresentationEmbed title="Aerovictors presentation" fileUrl="/files/aerovictors-presentation.pptx" previewUrl="/files/aerovictors-presentation.pdf" slidesBasePath="/images/aerovictors" slideCount={12} downloadName="Aerovictors - presentation.pptx" />
        </div>
      </motion.section>

      <RegionGatedVideo title="Aerovictors presentation video" videoId="UecoT3rmyjY" />
    </main>
  </Layout>
);

export default Aerovictors;
