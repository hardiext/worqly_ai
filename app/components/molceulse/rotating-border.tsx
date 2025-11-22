"use client";

import { motion } from "framer-motion";

export default function GlowBorderPill() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "linear",
      }}
      className="
        relative p-[2px] 
        rounded-full 
        overflow-hidden
        w-fit
        "
      style={{
        // Border gradient
        background:
          "conic-gradient(from 0deg, #ff0000, #a855f7, #ff0000)",
        // Mask supaya cuma border yg keliatan
        mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMask:
          "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        maskComposite: "exclude",
        WebkitMaskComposite: "xor",
      }}
    >
      {/* Glow very subtle */}
      <div className="absolute inset-0 rounded-full bg-red-500/30 blur-[10px] opacity-20 pointer-events-none" />

      {/* Content */}
      <div className="relative rounded-full px-6 py-2 bg-transparent text-white">
        Smart Ai Interview Agent
      </div>
    </motion.div>
  );
}
