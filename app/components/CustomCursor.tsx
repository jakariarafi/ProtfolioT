"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Drop {
  id: number;
  x: number;
  y: number;
}

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [drops, setDrops] = useState<Drop[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    let lastTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const now = Date.now();
      // প্রতি ৮০ মিলি সেকেন্ড পর পর নতুন ড্রপ তৈরি হবে
      if (now - lastTime > 80) {
        const newDrop = { id: now, x: e.clientX, y: e.clientY };
        
        setDrops((prev) => [...prev.slice(-10), newDrop]);

        // ১ সেকেন্ড পর পর ড্রপগুলো স্বয়ংক্রিয়ভাবে ডিলিট হয়ে যাবে যাতে জমে না থাকে
        setTimeout(() => {
          setDrops((prev) => prev.filter((drop) => drop.id !== newDrop.id));
        }, 1000);

        lastTime = now;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!isMounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden hidden md:block">
      {/* ফেইড আউট হয়ে মিলিয়ে যাওয়ার ট্রেইল বা ফোঁটাগুলো */}
      <AnimatePresence>
        {drops.map((drop) => (
          <motion.span
            key={drop.id}
            initial={{ scale: 0.5, opacity: 0.8 }}
            animate={{ scale: 2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute rounded-full bg-[#ff4d79]/60 shadow-[0_0_10px_#ff4d79]"
            style={{
              left: `${drop.x}px`,
              top: `${drop.y}px`,
              width: "10px",
              height: "10px",
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </AnimatePresence>

      {/* মূল মাউস কার্সর ডট */}
      <div
        className="absolute w-4 h-4 rounded-full bg-[#ff4d79] shadow-[0_0_12px_#ff4d79] pointer-events-none"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      />
    </div>
  );
}