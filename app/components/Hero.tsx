"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Download, ArrowRight, Check, Code2, Rocket } from "lucide-react";

// --- Particle Component ---
const Particle = ({ scrollY, index }: { scrollY: MotionValue<number>; index: number }) => {
  const rand1 = Math.abs((Math.sin(index * 12.9898) * 43758.5453) % 1);
  const rand2 = Math.abs((Math.sin(index * 78.233) * 43758.5453) % 1);

  const angle = rand1 * Math.PI * 2; 
  const distance = 80 + rand2 * 250; 
  const size = 3 + rand1 * 5; 

  const particleStyles = [
    "bg-[#ff4d79] shadow-[0_0_12px_#ff4d79]",
    "bg-rose-400 shadow-[0_0_12px_#fb7185]",
    "bg-sky-400 shadow-[0_0_12px_#38bdf8]",
    "bg-pink-500 shadow-[0_0_12px_#ec4899]",
  ];
  const colorClass = particleStyles[Math.floor(rand2 * particleStyles.length)];

  const x = useTransform(scrollY, [0, 400], [0, Math.cos(angle) * distance]);
  const y = useTransform(scrollY, [0, 400], [0, Math.sin(angle) * distance]);
  const opacity = useTransform(scrollY, [0, 100, 250, 400], [0, 1, 1, 0]);
  const scale = useTransform(scrollY, [0, 200, 400], [0.5, 1.4, 0]);

  return (
    <motion.div
      className={`absolute top-1/2 left-1/2 rounded-full ${colorClass}`}
      style={{
        x,
        y,
        opacity,
        scale,
        width: `${size}px`,
        height: `${size}px`,
        marginTop: `${-size / 2}px`,
        marginLeft: `${-size / 2}px`,
        zIndex: 30,
      }}
    />
  );
};

export default function Hero() {
  const { scrollY } = useScroll();
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [downloadState, setDownloadState] = useState("idle"); 
  const [progress, setProgress] = useState(0);

  const imageOpacityTransform = useTransform(scrollY, [0, 200], [1, 0]);
  const imageScaleTransform = useTransform(scrollY, [0, 250], [1, 0]);
  const imageBlurTransform = useTransform(scrollY, [0, 150], ["blur(0px)", "blur(20px)"]);
  const ringOpacityTransform = useTransform(scrollY, [0, 300], [1, 0]);
  
  // ব্যাজগুলোর জন্যও ছবির মতো স্ক্রল অপাসিটি ও স্কেল ইফেক্ট
  const badgeOpacityTransform = useTransform(scrollY, [0, 180], [1, 0]);
  const badgeScaleTransform = useTransform(scrollY, [0, 200], [1, 0.8]);

  useEffect(() => {
    setIsMounted(true);
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const imageOpacity = isMobile ? 1 : imageOpacityTransform;
  const imageScale = isMobile ? 1 : imageScaleTransform;
  const imageBlur = isMobile ? "blur(0px)" : imageBlurTransform;
  const ringOpacity = isMobile ? 0 : ringOpacityTransform;
  const badgeOpacity = isMobile ? 1 : badgeOpacityTransform;
  const badgeScale = isMobile ? 1 : badgeScaleTransform;

  const handleDownload = () => {
    if (downloadState !== "idle") return;

    setDownloadState("downloading");
    setProgress(0);
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 10;

      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(currentProgress);
        clearInterval(interval);
        
        const link = document.createElement("a");
        link.href = "/maria sultana trisha.pdf"; 
        link.download = "Maria_Sultana_Trisha_CV.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setTimeout(() => {
          setDownloadState("success");
          setTimeout(() => {
            setDownloadState("idle");
            setProgress(0);
          }, 3000);
        }, 300);
      } else {
        setProgress(currentProgress);
      }
    }, 250); 
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-pink-50/20 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100 pt-32 pb-20 flex items-center transition-colors duration-300"
    >
      {/* Background Soft Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 top-10 h-[550px] w-[550px] rounded-full bg-[#ff4d79]/10 dark:bg-[#ff4d79]/5 blur-[150px]" />
        <div className="absolute -right-40 bottom-10 h-[550px] w-[550px] rounded-full bg-rose-400/10 dark:bg-rose-500/5 blur-[150px]" />
      </div>

      <div className="relative z-20 mx-auto flex max-w-7xl items-center px-6 md:px-12 w-full">
        <div className="grid w-full items-center gap-14 lg:grid-cols-12">
          
          {/* LEFT CONTENT (7 Columns) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] text-slate-900 dark:text-white tracking-tight"
            >
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d79] via-rose-500 to-pink-600">
                Maria Sultana Trisha
              </span>
            </motion.h1>

            {/* Typewriter */}
            <div className="text-xl md:text-2xl font-extrabold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <span className="text-[#ff4d79]">&gt;</span>
              <TypeAnimation
                sequence={[
                  "Software Engineer",
                  2000,
                  "AI & ML Researcher",
                  2000,
                  "Problem Solver",
                  2000,
                  "IoT & Robotics Innovator",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </div>

            {/* Bio Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-xl text-base md:text-lg leading-relaxed text-slate-600 dark:text-slate-400 font-medium"
            >
              Passionate Computer Science student at UAP who builds intelligent applications, embedded systems, and scalable web solutions to solve real-world challenges.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <a 
                href="#contact"
                className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff4d79] to-rose-500 px-7 py-4 font-bold text-sm text-white shadow-lg shadow-[#ff4d79]/30 transition-all hover:scale-105 hover:shadow-xl cursor-pointer"
              >
                <span>Let's Talk</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>

              {/* Download CV Button with Progress Bar */}
              <button 
                onClick={handleDownload}
                className={`relative overflow-hidden flex w-52 justify-center items-center gap-2 rounded-2xl border px-6 py-4 transition-all duration-300 font-bold text-sm cursor-pointer shadow-sm ${
                  downloadState === "success" 
                    ? "border-emerald-500 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400" 
                    : downloadState === "downloading"
                    ? "border-[#ff4d79] bg-pink-50/50 dark:bg-pink-950/30 text-slate-900 dark:text-white" 
                    : "border-pink-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-800 dark:text-slate-200 hover:border-[#ff4d79] hover:text-[#ff4d79]"
                }`}
              >
                {downloadState === "downloading" && (
                  <div 
                    className="absolute left-0 top-0 h-full bg-[#ff4d79]/20 transition-all duration-200 ease-out z-0"
                    style={{ width: `${progress}%` }}
                  />
                )}

                <div className="relative z-10 flex items-center gap-2">
                  {downloadState === "idle" && (
                    <>
                      <Download size={16} />
                      <span>Download CV</span>
                    </>
                  )}
                  {downloadState === "downloading" && (
                    <span>Downloading {progress}%</span>
                  )}
                  {downloadState === "success" && (
                    <>
                      <Check size={16} />
                      <span>Downloaded!</span>
                    </>
                  )}
                </div>
              </button>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE AREA (5 Columns) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center items-center h-[420px] md:h-[550px]"
          >
            {/* Glowing Backdrop */}
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-[320px] w-[320px] md:h-[420px] md:w-[420px] rounded-full bg-gradient-to-tr from-[#ff4d79]/20 to-sky-400/25 blur-3xl pointer-events-none"
            />

            {/* Rotating Outer Ring */}
            <motion.div
              style={{ opacity: ringOpacity }}
              animate={{ rotate: 360 }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              className="absolute h-[350px] w-[350px] md:h-[440px] md:w-[440px] rounded-full border-2 border-dashed border-[#ff4d79]/30 pointer-events-none"
            />

            {/* Particle Effects */}
            {isMounted && !isMobile && [...Array(40)].map((_, i) => (
              <Particle key={i} scrollY={scrollY} index={i + 1} />
            ))}

            {/* Floating Decorative Badges (스크롤 করলে ছবির মতো মিলিয়ে যাবে) */}
            <motion.div
              style={{ opacity: badgeOpacity, scale: badgeScale }}
              animate={{ y: [0, -10, 0] }}
              transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
              className="absolute top-6 left-2 md:-left-4 z-30 px-4 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-pink-100 dark:border-slate-800 shadow-xl flex items-center gap-2.5 text-xs font-bold text-slate-800 dark:text-slate-200"
            >
              <div className="w-7 h-7 rounded-xl bg-pink-100 dark:bg-pink-950/60 text-[#ff4d79] flex items-center justify-center">
                <Code2 size={15} />
              </div>
              <span>Full-Stack & ML</span>
            </motion.div>

            <motion.div
              style={{ opacity: badgeOpacity, scale: badgeScale }}
              animate={{ y: [0, 10, 0] }}
              transition={{ y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
              className="absolute bottom-8 right-2 md:-right-4 z-30 px-4 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-pink-100 dark:border-slate-800 shadow-xl flex items-center gap-2.5 text-xs font-bold text-slate-800 dark:text-slate-200"
            >
              <div className="w-7 h-7 rounded-xl bg-pink-50 dark:bg-pink-950/60 text-[#ff4d79] flex items-center justify-center">
                <Rocket size={15} />
              </div>
              <span>UAP CSE Student</span>
            </motion.div>

            {/* Main Perfectly Circular Image Container */}
            <motion.div
              style={{
                opacity: imageOpacity,
                scale: imageScale,
                filter: imageBlur, 
              }}
              className="relative z-10 h-[280px] w-[280px] md:h-[380px] md:w-[380px] rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl shadow-[#ff4d79]/25 bg-gradient-to-tr from-pink-100 to-white dark:from-slate-800 dark:to-slate-900"
            >
              <motion.img
                src="/image.png"
                alt="Maria Sultana Trisha"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-full w-full object-cover object-top"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}