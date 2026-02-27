"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Home as HomeIcon } from "lucide-react";

import { StitchHeroSection } from "@/components/animations/StitchUI3D";
import { AboutThemeSection } from "@/components/animations/AboutThemeSection";
import { ThemeSection } from "@/components/animations/ThemeSection";
import { ManavSection } from "@/components/animations/ManavSection";
import { MindMapSection } from "@/components/animations/MindMapSection";
import { DiscussionsSection } from "@/components/animations/DiscussionsSection";
import { ImpactSection } from "@/components/animations/ImpactSection";
import { SpeakersSection } from "@/components/animations/SpeakersSection";
import { AIModelsSection } from "@/components/animations/AIModelsSection";
import { AudiobookSection } from "@/components/animations/AudiobookSection";
import { ArchitectsSection } from "@/components/animations/ArchitectsSection";

// Ordered structure of chapters to support Prev/Next sequential navigation
export const CHAPTERS = [
  { id: "about", chapterNumber: "1", title: "About", sub: "The Vision" },
  { id: "sutras", chapterNumber: "2", title: "Sutras", sub: "Three Pillars" },
  { id: "manav", chapterNumber: "3", title: "M.A.N.A.V.", sub: "Human-Centric AI" },
  { id: "chakras", chapterNumber: "4", title: "Chakras", sub: "Seven Domains" },
  { id: "discussions", chapterNumber: "5", title: "Panels", sub: "Live Discussions" },
  { id: "impact", chapterNumber: "6", title: "Impact", sub: "Outcomes" },
  { id: "speakers", chapterNumber: "7", title: "Speakers", sub: "Key Voices" },
  { id: "models", chapterNumber: "8", title: "Models", sub: "Indian AI" },
  { id: "audiobook", chapterNumber: "", title: "Audiobook", sub: "Listen Now" },
  { id: "architects", chapterNumber: "", title: "Architects", sub: "The Builders" },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("home");

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return <StitchHeroSection onSelect={setActiveSection} />;
      case "about":
        return <AboutThemeSection />;
      case "sutras":
        return <ThemeSection />;
      case "manav":
        return <ManavSection />;
      case "chakras":
        return <MindMapSection />;
      case "discussions":
        return <DiscussionsSection />;
      case "impact":
        return <ImpactSection />;
      case "speakers":
        return <SpeakersSection />;
      case "models":
        return <AIModelsSection />;
      case "audiobook":
        return <AudiobookSection />;
      case "architects":
        return <ArchitectsSection />;
      default:
        return <StitchHeroSection onSelect={setActiveSection} />;
    }
  };

  // Helper properties to figure out navigation state
  const currentChapterIndex = CHAPTERS.findIndex(c => c.id === activeSection);
  const currentChapter = CHAPTERS[currentChapterIndex];
  const hasPrev = currentChapterIndex > 0;
  const hasNext = currentChapterIndex < CHAPTERS.length - 1;

  const navigateToChapter = (index: number) => {
    if (index >= 0 && index < CHAPTERS.length) {
      setActiveSection(CHAPTERS[index].id);
    }
  };

  return (
    <main className="w-screen h-screen overflow-hidden bg-[#02040A] text-white selection:bg-[#FF8C00] selection:text-white relative [perspective:1200px]">

      {/* Dynamic Content Frame */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className={`w-full h-full overflow-y-auto overflow-x-hidden no-scrollbar ${activeSection !== 'home' ? 'pt-32' : ''}`}
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>

      {/* Global 3D Navigation Header visible when not on home */}
      <AnimatePresence>
        {activeSection !== "home" && currentChapter && (
          <motion.header
            initial={{ opacity: 0, y: -50, rotateX: -20 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -50, rotateX: -20 }}
            transition={{ type: "spring", bounce: 0.4, duration: 1 }}
            className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none"
          >
            {/* Top Fade Gradient for legibility */}
            <div className="absolute inset-0 h-48 bg-gradient-to-b from-[#02040A] via-[#02040A]/80 to-transparent pointer-events-none z-0"></div>

            <div className="relative z-10 flex items-start justify-between px-6 pt-6 md:px-12 w-full max-w-[100vw]">

              {/* Left Side: Home Button + Prev Button */}
              <div className="flex flex-col gap-2 md:gap-3 pointer-events-auto">
                <button
                  onClick={() => setActiveSection("home")}
                  className="flex justify-center items-center w-max gap-1 md:gap-2 px-3 py-2 md:px-5 md:py-2.5 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 text-white/80 hover:bg-black/80 hover:border-[#FF8C00]/50 hover:text-[#FF8C00] transition-colors shadow-lg group"
                >
                  <HomeIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  <span className="font-bold tracking-[0.2em] uppercase text-[9px] md:text-xs">Home</span>
                </button>

                {hasPrev && (
                  <button
                    onClick={() => navigateToChapter(currentChapterIndex - 1)}
                    className="flex items-center gap-1 md:gap-2 group p-1.5 md:p-2 pr-2.5 md:pr-6 rounded-full bg-sky-950/40 backdrop-blur-xl border border-white/10 hover:border-[#00E5FF]/50 transition-all shadow-[0_5px_20px_rgba(0,0,0,0.5)]"
                  >
                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:-translate-x-1 transition-transform border border-white/5 shrink-0">
                      <ChevronLeft className="text-[#00E5FF] w-4 h-4 md:w-4 md:h-4" />
                    </div>
                    <div className="flex-col text-left hidden md:flex">
                      <span className="text-[9px] uppercase tracking-[0.2em] text-[#00E5FF] font-bold">Previous</span>
                      <span className="text-[10px] md:text-xs uppercase tracking-widest text-white/60">{CHAPTERS[currentChapterIndex - 1].chapterNumber ? `Ch ${CHAPTERS[currentChapterIndex - 1].chapterNumber} // ` : ""}{CHAPTERS[currentChapterIndex - 1].title}</span>
                    </div>
                  </button>
                )}
              </div>

              {/* Center: Glowing 3D Chapter Title */}
              <div className="flex-1 flex flex-col items-center justify-start mt-1 md:mt-2 pointer-events-none px-2 md:px-4 min-w-0">
                <motion.div
                  className="px-3 md:px-6 py-1 md:py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-2 md:mb-4 shadow-[0_0_20px_rgba(0,E5,FF,0.1)]"
                >
                  <span className="text-[8px] md:text-[10px] tracking-[0.2em] md:tracking-[0.4em] uppercase font-black text-[#00E5FF]">
                    {currentChapter.chapterNumber ? `CHAPTER ${currentChapter.chapterNumber}` : "BONUS CONTENT"}
                  </span>
                </motion.div>

                <h1
                  className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-transparent bg-clip-text filter drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] whitespace-normal md:whitespace-nowrap text-center leading-[1.1] md:leading-normal"
                  style={{
                    backgroundImage: 'linear-gradient(to bottom, #ffffff, #a1a1aa)',
                    textShadow: '0 10px 30px rgba(0,0,0,0.8)'
                  }}
                >
                  {currentChapter.title}
                </h1>
                <p className="mt-1 md:mt-2 text-[#FF8C00] text-[10px] md:text-sm font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] font-serif italic text-center">
                  — {currentChapter.sub}
                </p>
              </div>

              {/* Right Side: Next Button */}
              <div className="flex flex-col items-end gap-2 md:gap-3 pointer-events-auto">
                <div className="h-8 md:h-10"></div> {/* Spacer to align with Prev button since Home is missing here */}
                {hasNext && (
                  <button
                    onClick={() => navigateToChapter(currentChapterIndex + 1)}
                    className="flex items-center gap-1 md:gap-2 group p-1.5 md:p-2 pl-2.5 md:pl-6 rounded-full bg-sky-950/40 backdrop-blur-xl border border-white/10 hover:border-[#FF8C00]/50 transition-all shadow-[0_5px_20px_rgba(0,0,0,0.5)]"
                  >
                    <div className="flex-col text-right hidden md:flex">
                      <span className="text-[9px] uppercase tracking-[0.2em] text-[#FF8C00] font-bold">Next</span>
                      <span className="text-[10px] md:text-xs uppercase tracking-widest text-white/60">{CHAPTERS[currentChapterIndex + 1].chapterNumber ? `Ch ${CHAPTERS[currentChapterIndex + 1].chapterNumber} // ` : ""}{CHAPTERS[currentChapterIndex + 1].title}</span>
                    </div>
                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-1 transition-transform border border-white/5 shrink-0">
                      <ChevronRight className="text-[#FF8C00] w-4 h-4 md:w-4 md:h-4" />
                    </div>
                  </button>
                )}
              </div>

            </div>
          </motion.header>
        )}
      </AnimatePresence>
    </main>
  );
}
