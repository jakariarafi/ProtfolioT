"use client";

import { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { ExternalLink, GitBranch, Heart, Star, MessageSquare, Send, User, Edit2, Check } from "lucide-react";
import { db } from "../lib/firebase";
import { ref, onValue, update, push } from "firebase/database";

interface Comment {
  id: string;
  author: string;
  visitorId: string;
  text: string;
  timestamp: number;
}

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  liveLink: string;
  githubLink: string;
  likes: number;
  rating: number;
  comments: Record<string, Comment>;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: "DhakaRoad-QA: Automated Pothole Detection & Severity Assessment",
      category: "Public Transportation & AI",
      description: "Developed a smart public transportation management application featuring real-time GPS tracking, route optimization, and a digital reservation system with live traffic data integration.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600",
      liveLink: "#",
      githubLink: "#",
      likes: 18,
      rating: 4.9,
      comments: {},
    },
    {
      id: 2,
      title: "FyreFix: Autonomous Fire-Fighting Robotic System",
      category: "Robotics & Embedded Systems",
      description: "Developed an ESP32-based autonomous firefighting robot with IR flame detection, ultrasonic obstacle avoidance, and a Web UI for real-time monitoring and manual control.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600",
      liveLink: "#",
      githubLink: "#",
      likes: 24,
      rating: 5.0,
      comments: {},
    },
    {
      id: 3,
      title: "Join2Give2 - Donation & Volunteer Management System",
      category: "Full-Stack Web Development",
      description: "Developed a full-stack web-based Donation and Volunteer Management System featuring role-based access control, donation tracking, and event management using Django and Bootstrap.",
      image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb9?auto=format&fit=crop&q=80&w=600",
      liveLink: "#",
      githubLink: "#",
      likes: 15,
      rating: 4.8,
      comments: {},
    },
    {
      id: 4,
      title: "MediMate - Smart IoT-Based Medicine Reminder System",
      category: "IoT & Healthcare",
      description: "Developed an IoT-based Smart Medicine Reminder System using ESP32 providing real-time alerts through voice, buzzer, LED, and LCD notifications with a Wi-Fi-enabled web dashboard.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600",
      liveLink: "#",
      githubLink: "#",
      likes: 21,
      rating: 4.9,
      comments: {},
    },
    {
      id: 5,
      title: "Quantum E-Metro - Smart Metro Ticketing System",
      category: "Full-Stack Web Development",
      description: "Developed a full-stack web-based Smart Metro Management System featuring online ticket booking, pass management, and real-time schedule tracking using Django and Bootstrap.",
      image: "https://images.unsplash.com/photo-1514474959185-1472d7c450d4?auto=format&fit=crop&q=80&w=600",
      liveLink: "#",
      githubLink: "#",
      likes: 19,
      rating: 4.7,
      comments: {},
    },
    {
      id: 6,
      title: "NG-PON1 and NG-PON2 Design & Simulation",
      category: "Optical Networks & OptiSystem",
      description: "Simulated downstream NG-PON1 and NG-PON2 optical network models using TDM in OptiSystem, analyzing performance through BER, QF, and eye diagram evaluation.",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600",
      liveLink: "#",
      githubLink: "#",
      likes: 14,
      rating: 4.6,
      comments: {},
    },
    {
      id: 7,
      title: "Vive Study Café Management System",
      category: "Database Management System",
      description: "Built a relational database management system for a study café to manage customer reservations, inventory, payments, and subscriptions using ER modeling and SQL.",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=600",
      liveLink: "#",
      githubLink: "#",
      likes: 12,
      rating: 4.7,
      comments: {},
    },
  ]);

  const [activeCommentBox, setActiveCommentBox] = useState<number | null>(null);
  const [commentAuthor, setCommentAuthor] = useState("");
  const [newCommentText, setNewCommentText] = useState("");

  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [visitorId, setVisitorId] = useState("");

  useEffect(() => {
    let storedId = localStorage.getItem("portfolio_visitor_code");
    if (!storedId) {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      storedId = `#${randomNum}`;
      localStorage.setItem("portfolio_visitor_code", storedId);
    }
    setVisitorId(storedId);

    const projectsRef = ref(db, "projects");
    const unsubscribe = onValue(projectsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setProjects((prev) =>
          prev.map((proj) => ({
            ...proj,
            likes: data[proj.id]?.likes ?? proj.likes,
            rating: data[proj.id]?.rating ?? proj.rating,
            comments: data[proj.id]?.comments ?? {},
          }))
        );
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLike = (id: number, currentLikes: number) => {
    const projectRef = ref(db, `projects/${id}`);
    update(projectRef, { likes: currentLikes + 1 });
  };

  const handleRating = (id: number, newRating: number) => {
    const projectRef = ref(db, `projects/${id}`);
    update(projectRef, { rating: newRating });
  };

  const handleAddComment = (id: number, e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const commentsRef = ref(db, `projects/${id}/comments`);
    const finalAuthor = commentAuthor.trim() ? commentAuthor.trim() : "Anonymous";

    push(commentsRef, {
      author: finalAuthor,
      visitorId: visitorId,
      text: newCommentText.trim(),
      timestamp: Date.now(),
    });

    setNewCommentText("");
    setCommentAuthor("");
  };

  const handleUpdateComment = (projectId: number, commentId: string) => {
    if (!editText.trim()) return;
    const commentRef = ref(db, `projects/${projectId}/comments/${commentId}`);
    update(commentRef, { text: editText.trim() });
    setEditingCommentId(null);
    setEditText("");
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="projects" className="relative min-h-screen bg-gradient-to-b from-white via-pink-50/20 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-32 px-6 md:px-12 flex flex-col justify-center overflow-hidden font-sans transition-colors duration-300">
      
      {/* Background Soft Floating Glows (Skills সেকশনের মতো) */}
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
            Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
            Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d79] to-rose-400">Projects</span>
          </h2>
          <div className="mt-4 h-1.5 w-24 mx-auto rounded-full bg-gradient-to-r from-[#ff4d79] to-rose-400" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projects.map((project, index) => {
            const commentsArray = project.comments 
              ? Object.entries(project.comments).map(([key, val]) => ({ 
                  id: key, 
                  author: val.author || "Anonymous", 
                  visitorId: val.visitorId || "#0000", 
                  text: val.text,
                  timestamp: val.timestamp || 0 
                })) 
              : [];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="relative overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 rounded-3xl p-7 shadow-xl shadow-pink-500/5 dark:shadow-slate-950/40 hover:border-[#ff4d79]/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* --- WATER WAVE ANIMATION INSIDE CARD BOTTOM (Skills সেকশনের স্টাইলে) --- */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0 pointer-events-none opacity-30 dark:opacity-15">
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
                      fill="url(#project-water)"
                      fillOpacity="0.3"
                    ></path>
                    <defs>
                      <linearGradient id="project-water" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ff4d79" />
                        <stop offset="50%" stopColor="#fb7185" />
                        <stop offset="100%" stopColor="#38bdf8" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                </div>

                <div className="relative z-10">
                  <div className="relative h-48 w-full overflow-hidden rounded-2xl mb-5 border border-pink-100 dark:border-slate-800 shadow-inner">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-[#ff4d79] text-xs font-bold rounded-full border border-white/50 dark:border-slate-700 shadow-sm">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2.5 group-hover:text-[#ff4d79] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed font-normal">
                    {project.description}
                  </p>
                </div>

                <div className="relative z-10 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#ff4d79] to-rose-500 text-white text-xs font-bold shadow-md shadow-[#ff4d79]/20 hover:opacity-95 transition-all"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Source Code"
                      className="p-2.5 rounded-xl bg-white/90 dark:bg-slate-800/90 border border-pink-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-[#ff4d79] hover:border-[#ff4d79]/50 transition-all shadow-sm"
                    >
                      <GitBranch size={16} />
                    </a>
                  </div>

                  <div className="flex items-center justify-between text-slate-700 dark:text-slate-300 text-sm">
                    <button
                      onClick={() => handleLike(project.id, project.likes)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-pink-100 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-slate-800 hover:text-[#ff4d79] transition-all cursor-pointer shadow-sm"
                    >
                      <Heart size={15} className="text-[#ff4d79] fill-[#ff4d79]/20" />
                      <span className="font-bold text-xs">{project.likes}</span>
                    </button>

                    <div className="flex items-center gap-1.5 bg-white/80 dark:bg-slate-800/80 border border-pink-100 dark:border-slate-700 px-3 py-1.5 rounded-xl shadow-sm">
                      <Star size={14} className="text-amber-500 fill-amber-400" />
                      <span className="font-bold text-xs">{project.rating}</span>
                      <div className="flex gap-0.5 ml-1">
                        {[4, 5].map((starVal) => (
                          <button
                            key={starVal}
                            onClick={() => handleRating(project.id, starVal)}
                            className="text-[10px] text-slate-400 hover:text-amber-500 cursor-pointer"
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        setActiveCommentBox(activeCommentBox === project.id ? null : project.id)
                      }
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-pink-100 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-sky-500 transition-all cursor-pointer shadow-sm"
                    >
                      <MessageSquare size={15} className="text-sky-500" />
                      <span className="font-bold text-xs">{commentsArray.length}</span>
                    </button>
                  </div>

                  {activeCommentBox === project.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3"
                    >
                      <div className="max-h-40 overflow-y-auto space-y-2 pr-1 text-xs">
                        {commentsArray.length === 0 ? (
                          <p className="text-slate-400 italic text-center py-2">No comments yet. Say something!</p>
                        ) : (
                          commentsArray.map((com) => {
                            const isWithin15Minutes = Date.now() - com.timestamp < 15 * 60 * 1000;
                            const isMyComment = com.visitorId === visitorId;

                            return (
                              <div key={com.id} className="bg-white dark:bg-slate-800/90 p-3 rounded-xl border border-pink-100 dark:border-slate-700 space-y-1 shadow-sm">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-bold">
                                    <User size={12} className="text-[#ff4d79]" />
                                    <span>{com.author}</span>
                                    <span className="text-[10px] text-slate-400 bg-pink-50 dark:bg-slate-900 px-1.5 py-0.5 rounded font-mono">
                                      {com.visitorId}
                                    </span>
                                  </div>

                                  {isMyComment && isWithin15Minutes && editingCommentId !== com.id && (
                                    <button
                                      onClick={() => {
                                        setEditingCommentId(com.id);
                                        setEditText(com.text);
                                      }}
                                      className="text-slate-400 hover:text-[#ff4d79] transition-colors flex items-center gap-1 text-[10px]"
                                    >
                                      <Edit2 size={11} /> Edit
                                    </button>
                                  )}
                                </div>

                                {editingCommentId === com.id ? (
                                  <div className="flex gap-2 pt-1">
                                    <input
                                      type="text"
                                      value={editText}
                                      onChange={(e) => setEditText(e.target.value)}
                                      className="flex-1 bg-white dark:bg-slate-900 border border-[#ff4d79] rounded-lg px-2 py-1 text-xs text-slate-800 dark:text-white focus:outline-none"
                                    />
                                    <button
                                      onClick={() => handleUpdateComment(project.id, com.id)}
                                      className="px-2.5 py-1 bg-[#ff4d79] text-white rounded-lg text-xs font-bold hover:bg-[#e03b65]"
                                    >
                                      <Check size={12} />
                                    </button>
                                  </div>
                                ) : (
                                  <p className="text-slate-600 dark:text-slate-300 pl-4">{com.text}</p>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>

                      <form onSubmit={(e) => handleAddComment(project.id, e)} className="space-y-2 pt-1">
                        <input
                          type="text"
                          placeholder="Your Name (Leave blank for Anonymous)"
                          value={commentAuthor}
                          onChange={(e) => setCommentAuthor(e.target.value)}
                          className="w-full bg-white dark:bg-slate-800 border border-pink-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#ff4d79]"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            required
                            placeholder="Write a comment..."
                            value={newCommentText}
                            onChange={(e) => setNewCommentText(e.target.value)}
                            className="flex-1 bg-white dark:bg-slate-800 border border-pink-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#ff4d79]"
                          />
                          <button
                            type="submit"
                            className="p-2 bg-[#ff4d79] text-white rounded-xl hover:bg-[#e03b65] transition-colors cursor-pointer shadow-sm shadow-[#ff4d79]/30"
                          >
                            <Send size={14} />
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}