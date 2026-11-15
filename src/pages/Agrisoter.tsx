import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Camera, Languages, MessageCircle, Mic, Sprout } from "lucide-react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { PresentationEmbed } from "@/components/projects/PresentationEmbed";
import { RegionGatedVideo } from "@/components/projects/RegionGatedVideo";
import flowchart from "@/assets/upload/upload/Agrisoter Algorithm Flowchart.png";

const prototypeScreens = Array.from({ length: 7 }, (_, index) => `${import.meta.env.BASE_URL}images/agrisoter/apple${index + 1}.png`);

const capabilities = [
  { icon: Sprout, title: "Crop recommendations", description: "Match crop choices to soil conditions and local climate patterns." },
  { icon: Camera, title: "Crop health checks", description: "Use photos or video to help identify possible crop disease." },
  { icon: MessageCircle, title: "AI and expert help", description: "Give farmers a place to ask questions and seek further guidance." },
  { icon: Mic, title: "Voice assistance", description: "Make key guidance easier to access through spoken interaction." },
  { icon: Languages, title: "Multilingual access", description: "Make information more accessible across language barriers." },
];

const workflow = [
  "A solar-powered soil tester measures fertility, moisture, and quality.",
  "Measurements travel over Wi-Fi to the Agrisoter mobile app.",
  "AI analysis combines soil readings with local climate information.",
  "The app returns localised guidance for decisions throughout the growing cycle.",
];

const impact = [
  ["Food security", "Reduce avoidable crop losses with better-informed decisions."],
  ["Climate resilience", "Help farmers plan around less predictable weather."],
  ["Sustainability", "Encourage efficient irrigation and responsible fertiliser use."],
  ["Accessibility", "Bring voice assistance and multilingual support into the concept."],
  ["Scalability", "Use a modular approach that can adapt to different agricultural environments."],
];

const Agrisoter = () => {
  const [activeScreen, setActiveScreen] = useState(0);

  useEffect(() => {
    prototypeScreens.forEach((source) => {
      const image = new Image();
      image.fetchPriority = "low";
      image.src = source;
      void image.decode().catch(() => undefined);
    });
  }, []);

  const changeScreen = (direction: number) => {
    setActiveScreen((current) => (current + direction + prototypeScreens.length) % prototypeScreens.length);
  };

  return (
    <Layout>
      <main>
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative overflow-hidden border-b border-border/50 py-16 md:py-24"
        >
          <motion.div className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-transparent via-primary to-secondary" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, delay: 0.2 }} />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent_49.9%,hsl(var(--primary)/0.06)_50%,transparent_50.1%)] bg-[length:64px_64px] opacity-40" />
          <div className="container mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.12 }} className="relative z-10">
              <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                <ArrowLeft className="h-4 w-4" /> All projects
              </Link>
              <p className="mb-3 flex items-center gap-2 font-display text-sm text-primary"><span className="h-px w-8 bg-primary" /> CLIMATE-TECH PROPOSAL · OXFORD CLIMATE CHANGE CHALLENGE</p>
              <h1 className="font-display text-4xl font-bold text-foreground [text-shadow:0_0_32px_hsl(var(--primary)/0.24)] md:text-6xl">Agrisoter</h1>
              <p className="mt-4 max-w-xl text-xl text-muted-foreground">AI-powered climate-resilient agriculture</p>
              <p className="mt-6 max-w-2xl leading-7 text-muted-foreground">
                A proposed agricultural assistant that combines soil readings, climate information, and AI analysis to help farmers make more informed decisions from planting through harvest.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="cyber" size="lg" asChild className="group">
                  <a href="#solution">Explore the system <ArrowRight className="transition-transform group-hover:translate-x-1" /></a>
                </Button>
                <Button variant="glow" size="lg" asChild className="group">
                  <a href="#prototype">Browse app prototype <ArrowRight className="transition-transform group-hover:translate-x-1" /></a>
                </Button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.28 }} className="relative z-10 border-l-2 border-primary/60 pl-6 lg:ml-auto lg:max-w-md">
              <p className="font-display text-xs uppercase text-primary">The central idea</p>
              <p className="mt-3 text-lg leading-7 text-foreground">Connect the conditions in a farmer's field to timely, practical recommendations.</p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">Developed collaboratively by The Agrisoters for the Oxford Saïd Burjeel Holdings Climate Change Challenge.</p>
            </motion.div>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55 }} className="py-12">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 font-display text-xs text-primary">THE ORIGINAL DECK</p>
                <h2 className="font-display text-2xl font-semibold text-foreground">Agrisoter presentation</h2>
              </div>
              <span className="text-xs text-muted-foreground">PowerPoint viewer</span>
            </div>
            <PresentationEmbed title="Agrisoter presentation" fileUrl="/files/agrisoter-presentation.pptx" previewUrl="/files/agrisoter-presentation.pdf" slidesBasePath="/images/agrisoter" slideCount={12} downloadName="Agrisoter - presentation.pptx" />
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }} className="border-y border-border/50 bg-muted/10 py-16">
          <div className="container mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">
            <div>
              <p className="mb-3 font-display text-xs text-primary">THE CHALLENGE</p>
              <h2 className="font-display text-2xl font-semibold text-foreground">When weather becomes harder to predict</h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                Erratic rainfall, droughts, and floods can damage crops, disrupt planning, and threaten food security. Agrisoter began with a practical question:
              </p>
              <blockquote className="mt-6 border-l-2 border-primary pl-5 font-display text-xl leading-8 text-foreground">
                How can technology and real-time environmental data help farmers make better decisions?
              </blockquote>
            </div>
            <div className="flex flex-col justify-center border-t border-border/50 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <p className="mb-3 font-display text-xs text-primary">PROJECT DESCRIPTION</p>
              <p className="leading-7 text-muted-foreground">
                Agrisoter is an AI-powered agricultural assistant conceptualised to help farmers combat the effects of climate change and improve food security. By combining real-time soil data, climate models, and artificial intelligence, the proposed system provides personalised recommendations for crop selection, irrigation, fertilisation, and harvesting.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section id="solution" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.6 }} className="scroll-mt-20 py-20">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="mb-12 max-w-3xl">
              <p className="mb-3 font-display text-xs text-primary">THE SOLUTION</p>
              <h2 className="font-display text-3xl font-semibold text-foreground md:text-4xl">A connected agricultural intelligence system</h2>
              <p className="mt-5 text-lg leading-7 text-muted-foreground">Agrisoter proposes a loop between the field, environmental data, and the farmer's next action.</p>
            </div>
            <div className="grid gap-px border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
              {workflow.map((step, index) => (
                <motion.article key={step} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.08 }} className="bg-background p-6">
                  <span className="font-display text-sm text-primary">0{index + 1}</span>
                  <p className="mt-4 leading-6 text-foreground">{step}</p>
                </motion.article>
              ))}
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map(({ icon: Icon, title, description }, index) => (
                <motion.article key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.42, delay: index * 0.07 }} whileHover={{ y: -3 }} className="border-t border-border/60 py-5">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-base font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.58 }} className="border-y border-border/50 bg-muted/10 py-16">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="mb-8">
              <p className="mb-3 font-display text-xs text-primary">HOW IT WORKS</p>
              <h2 className="font-display text-2xl font-semibold text-foreground">From soil reading to field guidance</h2>
            </div>
            <motion.figure whileHover={{ scale: 1.005, boxShadow: "0 0 34px hsl(var(--primary)/0.2)" }} transition={{ duration: 0.25 }} className="overflow-hidden border border-primary/25 bg-black">
              <img src={flowchart} alt="Agrisoter workflow between the farmer, mobile app, soil tester, and climate models" className="h-auto w-full" loading="lazy" />
            </motion.figure>
            <p className="mt-4 text-sm text-muted-foreground">Soil measurements and climate models inform localised recommendations in the app.</p>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.58 }} className="py-16">
          <div className="container mx-auto max-w-6xl px-4">
            <p className="mb-3 font-display text-xs text-primary">TECHNOLOGY & INNOVATION</p>
            <h2 className="font-display text-2xl font-semibold text-foreground">A proposal built from connected components</h2>
            <dl className="mt-8 divide-y divide-border/60 border-y border-border/60">
              {[
                ["AI integration", "GPT API for agricultural analysis and conversational assistance"],
                ["Soil monitoring", "Modified Wi-Fi-enabled soil tester measuring fertility, moisture, and quality"],
                ["Power supply", "Solar-powered hardware concept"],
                ["Environmental data", "Local climate information and climate-model inputs"],
                ["Application", "Mobile application concept for recommendations and farmer support"],
                ["Data processing", "AI-based analysis of soil and environmental conditions"],
              ].map(([label, detail]) => (
                <div key={label} className="grid gap-1 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                  <dt className="font-medium text-foreground">{label}</dt>
                  <dd className="text-sm leading-6 text-muted-foreground">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.58 }} className="border-y border-border/50 bg-muted/10 py-16">
          <div className="container mx-auto max-w-6xl px-4">
            <p className="mb-3 font-display text-xs text-primary">IMPACT & SCALABILITY</p>
            <h2 className="font-display text-2xl font-semibold text-foreground">Designed around practical resilience</h2>
            <div className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {impact.map(([title, detail], index) => (
                <motion.article key={title} initial={{ opacity: 0, x: index % 2 === 0 ? -12 : 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: (index % 2) * 0.08 }} className="flex gap-4 border-t border-border/60 py-5">
                  <span className="font-display text-sm text-primary">0{index + 1}</span>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{detail}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section id="prototype" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.58 }} className="scroll-mt-20 py-20">
          <div className="container mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="mb-3 font-display text-xs text-primary">APP PROTOTYPE</p>
              <h2 className="font-display text-3xl font-semibold text-foreground">A farmer's view of Agrisoter</h2>
              <p className="mt-5 leading-7 text-muted-foreground">Browse the seven concept screens, from the home dashboard and soil analysis to crop health, irrigation, and AI assistance.</p>
              <div className="mt-6 flex items-center gap-3">
                <button type="button" onClick={() => changeScreen(-1)} className="grid h-10 w-10 place-items-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary" aria-label="Previous prototype screen">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="min-w-16 text-center font-mono text-xs tabular-nums text-muted-foreground">{String(activeScreen + 1).padStart(2, "0")} / 07</span>
                <button type="button" onClick={() => changeScreen(1)} className="grid h-10 w-10 place-items-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary" aria-label="Next prototype screen">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Prototype screens">
                {prototypeScreens.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={activeScreen === index}
                    aria-label={`Show prototype screen ${index + 1}`}
                    onClick={() => setActiveScreen(index)}
                    className={`h-1.5 w-7 transition-colors ${activeScreen === index ? "bg-primary" : "bg-border hover:bg-primary/50"}`}
                  />
                ))}
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative aspect-[1182/2426] w-full max-w-[310px] overflow-hidden">
                <motion.img
                  key={activeScreen}
                  src={prototypeScreens[activeScreen]}
                  alt={`Agrisoter mobile app prototype screen ${activeScreen + 1}`}
                  className="absolute inset-0 h-full w-full object-contain"
                  initial={{ opacity: 0.72 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} className="border-y border-border/50 bg-muted/10 py-14">
          <div className="container mx-auto max-w-6xl px-4">
            <p className="mb-3 font-display text-xs text-primary">PROJECT CONTEXT</p>
            <h2 className="font-display text-2xl font-semibold text-foreground">The Agrisoters</h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">A collaborative climate-technology proposal developed for the Oxford Saïd Burjeel Holdings Climate Change Challenge.</p>
          </div>
        </motion.section>

        <RegionGatedVideo title="Agrisoter pitch" videoId="SgsR6h8Mj5c" />

        <div className="container mx-auto max-w-6xl px-4 pb-14">
          <Link to="/projects/aerovictors" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">Next project: Aerovictors <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </main>
    </Layout>
  );
};

export default Agrisoter;
