"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import GlowingBackground from "@/components/background/GlowingBackground";
import HoneycombGrid from "@/components/honeycomb/HoneycombGrid";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const [view, setView] = useState<"selection" | "dashboard">("selection");
  const [isExtracting, setIsExtracting] = useState(false);

  const handleIconSelect = (id: string) => {
    setIsExtracting(true);
    setTimeout(() => {
      setIsExtracting(false);
      setView("dashboard");
    }, 2800);
  };

  const handleEnterDashboard = () => {
    setIsExtracting(true);
    setTimeout(() => {
      setIsExtracting(false);
      setView("dashboard");
    }, 2800);
  };

  return (
    <main className="min-h-screen w-full relative bg-background overflow-hidden">
      <AnimatePresence mode="wait">
        {view === "selection" ? (
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 h-screen w-full flex flex-col items-center justify-center overflow-hidden"
          >
            <GlowingBackground />
            
            {/* Homepage Hero Text */}
            <div className="absolute top-10 md:top-20 text-center z-20 px-6 max-w-4xl pointer-events-none w-full">
              <motion.h1 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-[0.15em] md:tracking-[0.2em] mb-3 md:mb-4 drop-shadow-2xl leading-tight"
              >
                Intelligent <span className="text-blue-500">Core</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white/40 text-[8px] sm:text-[10px] md:text-sm font-bold uppercase tracking-[0.2em] md:tracking-[0.4em] px-4"
              >
                Extracting Data • Unleashing Automation
              </motion.p>
            </div>

            {/* Honeycomb grid handles its own items */}
            <div className="w-full flex-1 flex items-center justify-center scale-90 sm:scale-100">
              <HoneycombGrid onSelect={handleIconSelect} />
            </div>

            {/* Direct Dashboard Link */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 md:bottom-12 z-30 w-full flex justify-center px-6"
            >
              <button 
                onClick={handleEnterDashboard}
                className="group flex items-center gap-3 md:gap-4 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl transition-all cursor-pointer"
              >
                <span className="text-white text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">Enter Inbox Workspace</span>
                <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Extraction Animation Overlay (Global) */}
            <AnimatePresence>
              {isExtracting && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-50 bg-black/40 backdrop-blur-[4px]"
                >
                   <div className="flex flex-col items-center gap-4 px-6 w-full max-w-xs md:max-w-md">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        className="h-[2px] bg-blue-500 shadow-[0_0_20px_#3b82f6]"
                      />
                      <div className="text-white text-[8px] md:text-xs font-black uppercase tracking-[0.3em] md:tracking-[0.5em] animate-pulse text-center">
                        Synchronizing Workspace
                      </div>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="h-screen w-full relative z-20 bg-background"
          >
            <DashboardLayout 
              onBack={() => setView("selection")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
