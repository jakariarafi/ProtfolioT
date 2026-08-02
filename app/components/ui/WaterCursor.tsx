"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Drop {
  id: number;
  x: number;
  y: number;
}

export default function WaterCursor() {
  const [drops, setDrops] = useState<Drop[]>([]);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      const newDrop: Drop = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
      };

      setDrops((prev) => [...prev.slice(-15), newDrop]);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff2a5f]/60 backdrop-blur-sm shadow-[0_0_10px_#ff2a5f]"
        style={{ left: mousePos.x, top: mousePos.y }}
      />

      {drops.map((drop) => (
        <motion.div
          key={drop.id}
          initial={{ scale: 0.2, opacity: 0.8 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ff2a5f] bg-[#ff2a5f]/20"
          style={{ left: drop.x, top: drop.y }}
        />
      ))}
    </div>
  );
}