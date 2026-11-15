import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PresentationEmbed } from "@/components/projects/PresentationEmbed";
import { RegionGatedVideo } from "@/components/projects/RegionGatedVideo";
import presentationUrl from "@/assets/upload/upload/Aerovictors - presentation.pptx?url";

const Aerovictors = () => (
  <Layout>
    <main>
      <section className="border-b border-border/50 py-16 md:py-20">
        <div className="container mx-auto max-w-5xl px-4">
          <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <p className="mb-3 font-display text-sm text-primary">COLLABORATIVE CLIMATE-TECH PROJECT</p>
          <h1 className="font-display text-4xl font-bold text-foreground md:text-5xl">Aerovictors</h1>
          <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
            A collaborative concept developed for the Oxford Climate Change Challenge. Explore the original presentation and team pitch below.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto max-w-5xl px-4">
          <PresentationEmbed title="Aerovictors - presentation.pptx" fileUrl={presentationUrl} downloadName="Aerovictors - presentation.pptx" />
        </div>
      </section>

      <RegionGatedVideo title="Aerovictors presentation video" videoId="UecoT3rmyjY" />
    </main>
  </Layout>
);

export default Aerovictors;
