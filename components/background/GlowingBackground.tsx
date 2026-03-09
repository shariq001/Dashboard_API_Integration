"use client";

import { motion } from "framer-motion";

const GlowingBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden flex items-center justify-center transition-all duration-700 bg-[#000814]"
      style={{
        background: "radial-gradient(circle at center, #000000 0%, #000814 40%, #002b5c 100%)"
      }}
    >
      {/* 1. Outer Blue Glow */}
      <div className="absolute inset-0 bg-blue-600/5 opacity-50 pointer-events-none" />
      
      {/* Central PNG Image */}
      <div className="relative z-10 flex items-center justify-center w-full h-full max-w-[1600px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: [0.95, 1, 0.95], 
            scale: [0.99, 1.01, 0.99],
            rotate: 360
          }}
          transition={{ 
            opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 20, repeat: Infinity, ease: "linear" }
          }}
          className="w-36 h-36 sm:w-64 sm:h-64 md:w-[380px] md:h-[380px] relative flex items-center justify-center"
        >
           <img 
              src="/From_KlickPin_CF_Erica_Anderson___Motion_graphics_design_Motion_design_Motion_design_animation_1-removebg-preview.png" 
              alt="Central Core" 
              className="w-full h-full object-contain pointer-events-none"
              style={{ 
                imageRendering: 'auto',
                filter: 'drop-shadow(0 0 30px rgba(59, 130, 246, 0.3))'
              }}
           />
        </motion.div>

        {/* Subtle light effects around the PNG */}
        <motion.div 
          className="absolute w-64 h-64 sm:w-96 sm:h-96 bg-blue-500/10 rounded-full blur-[60px] md:blur-[100px] pointer-events-none"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      {/* Rotating Background Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-blue-400/10 rounded-full"
            initial={{ width: 200 + i * 150, height: 200 + i * 150 }}
            animate={{
              rotate: i % 2 === 0 ? 360 : -360,
              opacity: [0.03, 0.1, 0.03],
              width: [200 + i * 150, 220 + i * 160, 200 + i * 150],
              height: [200 + i * 150, 220 + i * 160, 200 + i * 150],
            }}
            transition={{
              rotate: {
                duration: 40 + i * 15,
                repeat: Infinity,
                ease: "linear",
              },
              opacity: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              },
              width: { duration: 10, repeat: Infinity, ease: "easeInOut" },
              height: { duration: 10, repeat: Infinity, ease: "easeInOut" }
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default GlowingBackground;
