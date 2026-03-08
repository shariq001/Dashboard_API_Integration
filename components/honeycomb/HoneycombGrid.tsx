"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

interface HoneycombItem {
  id: string;
  name: string;
  icon: string;
  side: "left" | "right";
  position: { x: number; y: number };
}

// Tree-like alignment: 2 vertical, 1 distant
const ITEMS: HoneycombItem[] = [
  // Left side
  { id: "ai", name: "AI", icon: "/ai.svg", side: "left", position: { x: -350, y: -100 } },
  { id: "inbox", name: "Inbox", icon: "/inbox.svg", side: "left", position: { x: -350, y: 100 } },
  { id: "social_left", name: "All", icon: "/globe.svg", side: "left", position: { x: -520, y: 0 } },
  
  // Right side
  { id: "campaign", name: "Campaign", icon: "/campaign.svg", side: "right", position: { x: 350, y: -100 } },
  { id: "workflow", name: "Workflow", icon: "/workflow.svg", side: "right", position: { x: 350, y: 100 } },
  { id: "social_right", name: "All", icon: "/globe.svg", side: "right", position: { x: 520, y: 0 } },
];

const HoneycombGrid = ({ onSelect }: { onSelect: (id: string) => void }) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
    onSelect(id);
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-visible">
      <div className="relative w-full h-full flex items-center justify-center">
        {ITEMS.map((item) => (
          <motion.div
            key={item.id}
            layoutId={item.id}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              x: item.position.x, 
              y: item.position.y,
            }}
            onClick={() => handleSelect(item.id)}
            className={`
              absolute w-28 h-28 md:w-32 md:h-32 cursor-pointer group flex items-center justify-center
              ${selected === item.id ? "z-50" : "z-10"}
            `}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          >
            {/* Hexagon Background */}
            <div className={`
              absolute inset-0 clip-hexagon transition-all duration-300
              ${selected === item.id 
                ? "bg-blue-600 shadow-[0_0_30px_rgba(59,130,246,0.5)] opacity-100" 
                : "bg-white/10 opacity-0 group-hover:opacity-100"
              }
            `} />
            
            {/* Icon Content */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <div className="relative w-6 h-6 md:w-8 md:h-8">
                <img 
                  src={item.icon} 
                  alt={item.name} 
                  style={{ filter: "brightness(0) invert(1)" }}
                  className={`
                    w-full h-full object-contain transition-all duration-300
                    ${selected === item.id ? "scale-105 opacity-100" : "opacity-25 group-hover:opacity-70 scale-90"}
                  `}
                />
              </div>
            </div>

            {/* stylistic tree lines */}
            <motion.div 
              className={`absolute w-40 h-[1px] bg-gradient-to-r from-transparent via-blue-400/20 to-transparent -z-10 ${item.side === 'left' ? 'left-full' : 'right-full'}`}
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HoneycombGrid;
