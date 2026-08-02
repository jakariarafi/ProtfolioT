"use client";

import { motion } from "framer-motion";
import { ArrowUp, Globe, Mail, Share2 } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#d62852] text-white py-12 px-6 md:px-12 overflow-hidden font-sans">
      
      {/* --- WATER WAVE ANIMATION TOP OF FOOTER --- */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-0 pointer-events-none -translate-y-[99%]">
        <motion.svg
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="relative block w-[200%] h-[40px] md:h-[60px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,30 C150,90 350,-20 500,40 C650,100 900,10 1200,50 L1200,120 L0,120 Z"
            fill="#d62852"
          ></path>
        </motion.svg>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Copyright text */}
        <p className="text-white/90 text-xs md:text-sm text-center md:text-left">
          © {new Date().getFullYear()} Made by Hexa. All rights reserved.
        </p>

        {/* Social / Web Icons */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            title="Website / GitHub"
            className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md border border-white/20 transition-all shadow-sm text-white"
          >
            <Globe size={18} />
          </a>
          <a
            href="mailto:22201097@uap-bd.edu"
            title="Email"
            className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md border border-white/20 transition-all shadow-sm text-white"
          >
            <Mail size={18} />
          </a>
          <a
            href="#contact"
            title="Connect"
            className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md border border-white/20 transition-all shadow-sm text-white"
          >
            <Share2 size={18} />
          </a>
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-sm text-white font-bold text-xs md:text-sm"
        >
          <span>Back to top</span>
          <ArrowUp size={14} />
        </button>

      </div>
    </footer>
  );
}