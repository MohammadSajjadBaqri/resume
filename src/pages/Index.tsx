import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { AcademicsPreview } from "@/components/home/AcademicsPreview";
import { AchievementsPreview } from "@/components/home/AchievementsPreview";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <AcademicsPreview />
      <AchievementsPreview />
      <ProjectsPreview />
      <TestimonialsSection />
    </Layout>
  );
};

export default Index;
