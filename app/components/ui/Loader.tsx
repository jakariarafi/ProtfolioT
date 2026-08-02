"use client";

import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/95 backdrop-blur-md font-sans">
      
      {/* Puzzle Pieces Container */}
      <div className="relative w-24 h-24 flex items-center justify-center">
        
        {/* Top-Left Puzzle Piece */}
        <motion.div
          animate={{
            x: [-20, 0, -20],
            y: [-20, 0, -20],
            rotate: [0, -10, 0],
          }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-10 h-10 bg-[#ff2a5f] rounded-lg shadow-md shadow-[#ff2a5f]/30"
        />

        {/* Top-Right Puzzle Piece */}
        <motion.div
          animate={{
            x: [20, 0, 20],
            y: [-20, 0, -20],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-10 h-10 bg-rose-400 rounded-lg shadow-md shadow-rose-400/30"
        />

        {/* Bottom-Left Puzzle Piece */}
        <motion.div
          animate={{
            x: [-20, 0, -20],
            y: [20, 0, 20],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-10 h-10 bg-pink-500 rounded-lg shadow-md shadow-pink-500/30"
        />

        {/* Bottom-Right Puzzle Piece */}
        <motion.div
          animate={{
            x: [20, 0, 20],
            y: [20, 0, 20],
            rotate: [0, -10, 0],
          }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-10 h-10 bg-slate-900 rounded-lg shadow-md"
        />
      </div>

      <motion.p
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="mt-8 text-sm font-bold tracking-[0.25em] uppercase text-[#ff2a5f]"
      >
        Assembling Portfolio...
      </motion.p>
    </div>
  );
}