"use client";

import { motion, Variants } from "framer-motion";
import { Sparkles, GraduationCap, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function About() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com/Trishannika", label: "GitHub" },
    { icon: FaLinkedin, href: "https://www.linkedin.com/in/maria-sultana-trisha-559442376/", label: "LinkedIn" },
    { icon: FaTwitter, href: "https://twitter.com/your-username", label: "Twitter" },
  ];

  return (
    <section id="about" className="relative min-h-screen bg-gradient-to-b from-white via-pink-50/20 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-32 px-6 md:px-12 font-sans flex flex-col justify-center overflow-hidden transition-colors duration-300">
      
      {/* Background Soft Floating Glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -right-32 h-[500px] w-[500px] rounded-full bg-[#ff4d79]/10 dark:bg-[#ff4d79]/5 blur-[150px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 -left-32 h-[500px] w-[500px] rounded-full bg-sky-500/5 dark:bg-sky-500/5 blur-[150px] pointer-events-none" 
      />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 shadow-2xl shadow-pink-500/5 dark:shadow-slate-950/40 flex flex-col justify-center px-6 py-16 md:px-16 lg:px-20 rounded-[40px]">
        
        {/* --- WATER WAVE ANIMATION INSIDE CONTAINER BOTTOM --- */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0 pointer-events-none opacity-30 dark:opacity-15 rounded-b-[40px]">
          <motion.svg
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="relative block w-[200%] h-[70px]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,30 C150,90 350,-20 500,40 C650,100 900,10 1200,50 L1200,120 L0,120 Z"
              fill="url(#about-water)"
              fillOpacity="0.3"
            ></path>
            <defs>
              <linearGradient id="about-water" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff4d79" />
                <stop offset="50%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </motion.svg>
        </div>

        <div className="relative z-10 grid md:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image with Modern Frame (5 Columns) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-[380px] aspect-square rounded-[32px] overflow-hidden shadow-2xl shadow-[#ff4d79]/20 border-4 border-white dark:border-slate-800 group">
              <img
                src="/image.png"
                alt="Maria Sultana Trisha"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60" />
              
              <span className="absolute bottom-4 left-4 px-4 py-1.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-slate-900 dark:text-white text-xs font-extrabold rounded-full border border-white/40 dark:border-slate-700 shadow-sm flex items-center gap-1.5">
                <MapPin size={13} className="text-[#ff4d79]" /> Bangladesh
              </span>
            </div>
          </motion.div>

          {/* Right Column: Text Content (7 Columns) */}
          <div className="md:col-span-7 space-y-6">
            
            {/* Section Tag */}
            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/70 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-900/60 text-[#ff4d79] text-xs font-extrabold uppercase tracking-widest shadow-sm"
            >
              <Sparkles size={14} /> Get to know me
            </motion.div>

            <motion.h2
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight"
            >
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d79] to-rose-400">Me</span>
            </motion.h2>

            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-bold text-base"
            >
              <GraduationCap size={20} className="text-[#ff4d79]" />
              <span>CSE Graduate from University of Asia Pacific (UAP)</span>
            </motion.div>

            <motion.p
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="text-slate-600 dark:text-slate-400 leading-relaxed text-base md:text-lg font-medium"
            >
              Aspiring Computer Science and Engineering (CSE) graduate with a strong foundation in programming, software development, and problem-solving. Passionate about learning new technologies and applying technical knowledge to solve real-world challenges. Seeking an entry-level opportunity to contribute to a dynamic organization while continuously developing professional and technical skills.
            </motion.p>

            {/* Social Links Row */}
            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4 items-center"
            >
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-5 py-2.5 rounded-2xl bg-white/90 dark:bg-slate-800/90 border border-pink-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-[#ff4d79] hover:border-[#ff4d79]/50 hover:shadow-md transition-all duration-300 font-bold text-xs shadow-sm cursor-pointer"
                  >
                    <IconComponent size={16} />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}