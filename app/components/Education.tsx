"use client";

import { motion, Variants } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  result: string;
  year: string;
  location: string;
}

export default function Education() {
  const educationList: EducationItem[] = [
    {
      id: 1,
      degree: "Bachelor of Science (BSc) in Computer Science and Engineering",
      institution: "University of Asia Pacific (UAP), Dhaka, Bangladesh",
      result: "CGPA: 3.84 / 4.00",
      year: "Ongoing",
      location: "Dhaka, Bangladesh",
    },
    {
      id: 2,
      degree: "Higher Secondary Certificate (HSC) in Science",
      institution: "BAF Shaheen College, Dhaka",
      result: "GPA: 5.00 / 5.00",
      year: "2021",
      location: "Dhaka",
    },
    {
      id: 3,
      degree: "Secondary School Certificate (SSC) in Science",
      institution: "Tejgaon Adarsha School and College",
      result: "GPA: 5.00 / 5.00",
      year: "2019",
      location: "Dhaka",
    },
  ];

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="education" className="relative min-h-screen bg-gradient-to-b from-white via-pink-50/20 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-32 px-6 md:px-12 flex flex-col justify-center overflow-hidden font-sans transition-colors duration-300">
      
      {/* Background Soft Glows */}
      <div className="absolute top-1/3 -right-32 h-[450px] w-[450px] rounded-full bg-[#ff4d79]/10 dark:bg-[#ff4d79]/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -left-32 h-[450px] w-[450px] rounded-full bg-rose-500/5 dark:bg-rose-500/5 blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100/70 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-900/60 text-[#ff4d79] text-xs font-extrabold uppercase tracking-widest shadow-sm mb-4">
            Academic Background
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d79] to-rose-400">Education</span>
          </h2>
          <div className="mt-4 h-1.5 w-24 mx-auto rounded-full bg-gradient-to-r from-[#ff4d79] to-rose-400" />
        </motion.div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-pink-200 dark:border-slate-800 ml-4 md:ml-8 space-y-12">
          {educationList.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-8 md:pl-10 group"
            >
              {/* Timeline Node Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border-4 border-[#ff4ld79] group-hover:scale-125 transition-transform shadow-md shadow-[#ff4d79]/40" 
                   style={{ borderColor: "#ff4d79" }} />

              {/* Card Container */}
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                className="relative overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl shadow-pink-500/5 dark:shadow-slate-950/40 hover:border-[#ff4d79]/50 transition-all duration-300"
              >
                {/* --- WATER WAVE ANIMATION INSIDE CARD BOTTOM --- */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0 pointer-events-none opacity-20 dark:opacity-10">
                  <motion.svg
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                    className="relative block w-[200%] h-[40px]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,30 C150,90 350,-20 500,40 C650,100 900,10 1200,50 L1200,120 L0,120 Z"
                      fill="url(#edu-water)"
                      fillOpacity="0.25"
                    ></path>
                    <defs>
                      <linearGradient id="edu-water" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ff4d79" />
                        <stop offset="100%" stopColor="#38bdf8" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                </div>

                {/* Card Header */}
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 bg-[#ff4d79]/10 dark:bg-[#ff4d79]/20 border border-[#ff4d79]/20 rounded-2xl text-[#ff4d79] group-hover:scale-110 transition-transform shadow-sm">
                      <GraduationCap size={26} />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#ff4d79] transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mt-1">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-1.5 bg-pink-50 dark:bg-pink-950/50 border border-pink-200 dark:border-pink-900/60 text-[#ff4d79] text-xs font-bold rounded-full shadow-sm whitespace-nowrap">
                    <Calendar size={14} className="text-[#ff4d79]" />
                    <span>{edu.year}</span>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-sm">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium">
                    <MapPin size={16} className="text-[#ff4d79]" />
                    <span>{edu.location}</span>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-400 font-bold rounded-xl text-xs shadow-sm">
                    <Award size={14} className="text-emerald-500" />
                    <span>{edu.result}</span>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}