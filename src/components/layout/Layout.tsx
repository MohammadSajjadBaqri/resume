import { ReactNode, useState, useEffect } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ParticleBackground } from "@/components/effects/ParticleBackground";
import { IntroLoader } from "@/components/effects/IntroLoader";
import { ChatBot } from "@/components/chat/ChatBot";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const [showLoader, setShowLoader] = useState(() => {
    // Keep the intro loader to this tab's first visit.
    const hasVisited = sessionStorage.getItem("hasVisited");
    return !hasVisited;
  });

  useEffect(() => {
    if (showLoader) {
      sessionStorage.setItem("hasVisited", "true");
    }
  }, [showLoader]);

  if (showLoader) {
    return <IntroLoader onComplete={() => setShowLoader(false)} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background cyber-grid relative">
      {/* Background particles */}
      <ParticleBackground />
      
      {/* Subtle scanline */}
      <div className="fixed inset-0 scanline pointer-events-none z-50 opacity-20" />
      
      {/* Ambient glows */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[100px] pointer-events-none" />
      
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
      <ChatBot />
    </div>
  );
};