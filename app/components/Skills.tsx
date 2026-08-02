"use client";

import { motion, Variants } from "framer-motion";
import { 
  Code2, 
  Database, 
  Cpu, 
  Globe, 
  Terminal, 
  FileCode, 
  Coffee, 
  FileText, 
  Layout, 
  Layers, 
  Server, 
  GitBranch, 
  Monitor, 
  BookOpen, 
  Users 
} from "lucide-react";

export default function Skills() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "C / C++", level: 90, icon: <FileCode className="text-[#ff4d79]" size={26} /> },
        { name: "Java", level: 80, icon: <Coffee className="text-[#ff4d79]" size={26} /> },
        { name: "Python", level: 85, icon: <FileText className="text-[#ff4d79]" size={26} /> },
      ],
    },
    {
      title: "Web Technologies",
      skills: [
        { name: "HTML / CSS", level: 95, icon: <Layout className="text-[#ff4d79]" size={26} /> },
        { name: "JavaScript", level: 80, icon: <Code2 className="text-[#ff4d79]" size={26} /> },
        { name: "Django / Bootstrap", level: 85, icon: <Layers className="text-[#ff4d79]" size={26} /> },
      ],
    },
    {
      title: "Database & Tools",
      skills: [
        { name: "MySQL / SQL", level: 85, icon: <Server className="text-[#ff4d79]" size={26} /> },
        { name: "Git & GitHub", level: 90, icon: <GitBranch className="text-[#ff4d79]" size={26} /> },
        { name: "VS Code", level: 95, icon: <Monitor className="text-[#ff4d79]" size={26} /> },
      ],
    },
    {
      title: "Core CS & Soft Skills",
      skills: [
        { name: "Data Structures", level: 85, icon: <BookOpen className="text-[#ff4d79]" size={26} /> },
        { name: "OOP", level: 90, icon: <Cpu className="text-[#ff4d79]" size={26} /> },
        { name: "Problem Solving", level: 95, icon: <Users className="text-[#ff4d79]" size={26} /> },
      ],
    },
  ];

  return (
    <section id="skills" className="relative min-h-screen bg-gradient-to-b from-white via-pink-50/20 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-32 px-6 md:px-12 flex flex-col justify-center overflow-hidden font-sans transition-colors duration-300">
      
      {/* Background Soft Floating Glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -left-32 h-[450px] w-[450px] rounded-full bg-[#ff4d79]/10 dark:bg-[#ff4d79]/5 blur-[140px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 -right-32 h-[450px] w-[450px] rounded-full bg-rose-500/5 dark:bg-rose-500/5 blur-[140px] pointer-events-none" 
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100/70 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-900/60 text-[#ff4d79] text-xs font-extrabold uppercase tracking-widest shadow-sm mb-4">
            Expertise
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d79] to-rose-400">Skills</span>
          </h2>
          <div className="mt-4 h-1.5 w-24 mx-auto rounded-full bg-gradient-to-r from-[#ff4d79] to-rose-400" />
        </motion.div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.15 }}
              className="relative overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 rounded-3xl p-8 shadow-xl shadow-pink-500/5 dark:shadow-slate-950/40"
            >
              {/* Category Title */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 pb-3 border-b border-pink-100 dark:border-slate-800 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff4d79]" />
                {category.title}
              </h3>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    whileHover={{ y: -5, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex flex-col items-center justify-between p-4 bg-pink-50/40 dark:bg-slate-800/60 border border-pink-100/80 dark:border-slate-700 rounded-2xl shadow-sm hover:border-[#ff4d79]/60 hover:shadow-md hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-sm mb-3 group-hover:scale-110 transition-transform flex items-center justify-center">
                      {skill.icon}
                    </div>
                    
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 text-center tracking-tight mb-2">
                      {skill.name}
                    </span>

                    {/* Percentage Bar */}
                    <div className="w-full space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        <span>Level</span>
                        <span className="text-[#ff4d79]">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-pink-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.1 * skillIndex, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-[#ff4d79] to-rose-400 rounded-full"
                        />
                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}