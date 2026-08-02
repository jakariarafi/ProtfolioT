"use client";

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Awards from "./components/Awards";
import Reviews from "./components/Reviews"; 
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/ui/Loader";
import WaterCursor from "./components/ui/WaterCursor";
import ChatBox from "./components/ChatBox"; // <-- লক্ষ্য করুন, এখানে কোনো সেকেন্ড ব্র্যাকেট নেই

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <main className="bg-white dark:bg-slate-950 cursor-default">
      <WaterCursor />
      <Navbar />
      <Hero />
      <About /> 
      <Education />
      <Skills />
      <Projects />
      <Awards />
      <Reviews />
      <Contact />
      <Footer />
      <ChatBox />
    </main>
  );
}