"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Home, User, Cpu, Briefcase, Trophy, MessageSquare, Mail, FileText } from "lucide-react";

export default function Navbar() {
  const [activeTab, setActiveTab] = useState(0);
  const isClickScrolling = useRef(false);

  const navItems = [
    { name: "Home", icon: Home, href: "#home" },
    { name: "About", icon: User, href: "#about" },
    { name: "Skills", icon: Cpu, href: "#skills" },
    { name: "Projects", icon: Briefcase, href: "#projects" },
    { name: "Awards", icon: Trophy, href: "#awards" },
    { name: "Reviews", icon: MessageSquare, href: "#reviews" },
    { name: "Contact", icon: Mail, href: "#contact" },
  ];

  // পেজ স্ক্রোল করার সাথে সাথে activeTab আপডেট করার জন্য
  useEffect(() => {
    const handleScroll = () => {
      // যদি ইউজার লিঙ্কে ক্লিক করে থাকে, তবে স্ক্রল ইভেন্ট দিয়ে ট্যাব চেঞ্জ হওয়া ব্লক থাকবে
      if (isClickScrolling.current) return;

      const sections = navItems.map((item) => document.getElementById(item.href.replace("#", "")));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      sections.forEach((section, index) => {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(index);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string, index: number) => {
    e.preventDefault();
    setActiveTab(index);
    isClickScrolling.current = true; // লক অন করা হলো

    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      // স্ক্রল পুরোপুরি শেষ হতে আনুমানিক ৮০০ মিলিভেকেন্ড সময় ধরে লক বজায় রাখা হবে
      setTimeout(() => {
        isClickScrolling.current = false;
      }, 800);
    }
  };

  const handleViewResume = () => {
    window.open("/maria sultana trisha.pdf", "_blank");
  };

  return (
    <>
      {/* Desktop & General Top Bar */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 pt-6 pointer-events-none">
        
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleScrollToSection(e, "#home", 0)}
          className="pointer-events-auto flex items-center gap-2 group cursor-pointer bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-pink-100 dark:border-slate-800 shadow-md shadow-slate-900/5 dark:shadow-slate-950/20"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#ff4d79] to-rose-400 flex items-center justify-center text-white font-black shadow-md shadow-[#ff4d79]/30 text-sm">
            M
          </div>
          <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white font-sans">
            Maria<span className="text-[#ff4d79]">.</span>
          </span>
        </a>

        {/* Desktop Curved Navigation Bar */}
        <nav className="pointer-events-auto hidden md:flex relative bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-pink-100 dark:border-slate-800 shadow-2xl shadow-slate-900/10 dark:shadow-slate-950/40 rounded-full px-4 py-2.5 items-center gap-3">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeTab === index;

            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleScrollToSection(e, item.href, index)}
                className="relative px-3.5 py-2 flex flex-col items-center group cursor-pointer"
              >
                {isActive && (
                  <motion.div
                    layoutId="desktop-bubble"
                    className="absolute -top-7 w-11 h-11 bg-gradient-to-tr from-[#ff4d79] to-rose-400 rounded-full shadow-lg shadow-[#ff4d79]/40 flex items-center justify-center text-white border-4 border-white dark:border-slate-900"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  >
                    <Icon size={18} />
                  </motion.div>
                )}

                <div className={`transition-all duration-300 ${isActive ? "opacity-0 translate-y-2" : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300"}`}>
                  <Icon size={18} />
                </div>

                <span className={`text-[10px] font-extrabold tracking-wide transition-all duration-300 font-sans ${isActive ? "text-[#ff4d79] mt-1.5" : "text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100"}`}>
                  {item.name}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Resume Button */}
        <div className="pointer-events-auto flex items-center">
          <motion.button
            onClick={handleViewResume}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group relative flex overflow-hidden items-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff4d79] to-rose-400 px-5 py-3 text-xs font-bold text-white shadow-md shadow-[#ff4d79]/25 hover:shadow-lg transition-all cursor-pointer font-sans"
          >
            <span>Resume</span>
            <FileText size={15} className="transition-transform duration-300 group-hover:rotate-12" />
          </motion.button>
        </div>

      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-3 left-2 right-2 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 shadow-2xl shadow-slate-900/20 dark:shadow-slate-950/40 rounded-full px-1 pt-6 pb-2.5 flex items-center justify-around overflow-x-auto">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeTab === index;

          return (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleScrollToSection(e, item.href, index)}
              className="relative px-2 py-1 flex flex-col items-center group cursor-pointer"
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-bubble"
                  className="absolute -top-5 w-9 h-9 bg-gradient-to-tr from-[#ff4d79] to-rose-400 rounded-full shadow-md shadow-[#ff4d79]/40 flex items-center justify-center text-white border-2 border-white dark:border-slate-900"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                >
                  <Icon size={16} />
                </motion.div>
              )}

              <div className={`transition-all duration-300 ${isActive ? "opacity-0 translate-y-2" : "text-slate-400 dark:text-slate-500"}`}>
                <Icon size={16} />
              </div>

              <span className={`text-[9px] font-extrabold tracking-wide transition-all duration-300 font-sans ${isActive ? "text-[#ff4d79] mt-1" : "text-slate-400 dark:text-slate-500 opacity-70"}`}>
                {item.name}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}