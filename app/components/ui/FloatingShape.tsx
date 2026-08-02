"use client";

import { motion } from "framer-motion";

export default function FloatingShape() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 15, 0],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-10 w-12 h-12 rounded-2xl bg-gradient-to-r from-[#ff4d79]/20 to-rose-400/20 backdrop-blur-sm border border-pink-200/40"
      />
      <motion.div
        animate={{
          y: [0, 25, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-1/3 right-12 w-16 h-16 rounded-full bg-gradient-to-r from-sky-400/15 to-[#ff4d79]/15 backdrop-blur-sm border border-sky-200/30"
      />
    </div>
  );
}