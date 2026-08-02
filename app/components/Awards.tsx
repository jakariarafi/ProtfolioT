"use client";

import { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { Trophy, Sparkles, Heart, MessageSquare, Send, X, User, Edit2, Check } from "lucide-react";
import { db } from "../lib/firebase"; 
import { ref, onValue, update, push } from "firebase/database";

interface Comment {
  id: string;
  author: string;
  visitorId: string;
  text: string;
  timestamp: number;
}

interface AwardItem {
  id: number;
  title: string;
  category: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  likes: number;
  comments: Record<string, Comment>;
}

export default function Awards() {
  const [awards, setAwards] = useState<AwardItem[]>([
    {
      id: 1,
      title: "Vice Chancellor's Award",
      category: "Academic Excellence",
      issuer: "University of Asia Pacific (UAP)",
      date: "Spring 2024, Fall 2024, 2025",
      description: "Awarded for outstanding academic performance and maintaining top-tier results throughout the semesters.",
      image: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?auto=format&fit=crop&q=80&w=600",
      likes: 34,
      comments: {},
    },
    {
      id: 2,
      title: "Dean's Award",
      category: "Academic Excellence",
      issuer: "University of Asia Pacific (UAP)",
      date: "Spring 2023, 2025",
      description: "Awarded for exceptional academic excellence and brilliant score achievement in the department.",
      image: "https://images.unsplash.com/photo-1528297506728-9533d2ac3fa4?auto=format&fit=crop&q=80&w=600",
      likes: 28,
      comments: {},
    },
  ]);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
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

    const awardsRef = ref(db, "awards");
    const unsubscribe = onValue(awardsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setAwards((prev) =>
          prev.map((item) => ({
            ...item,
            likes: data[item.id]?.likes ?? item.likes,
            comments: data[item.id]?.comments ?? {},
          }))
        );
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLike = (id: number, currentLikes: number) => {
    const awardRef = ref(db, `awards/${id}`);
    update(awardRef, { likes: currentLikes + 1 });
  };

  const handleAddComment = (id: number, e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const commentsRef = ref(db, `awards/${id}/comments`);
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

  const handleUpdateComment = (awardId: number, commentId: string) => {
    if (!editText.trim()) return;
    const commentRef = ref(db, `awards/${awardId}/comments/${commentId}`);
    update(commentRef, { text: editText.trim() });
    setEditingCommentId(null);
    setEditText("");
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="awards" className="relative min-h-screen bg-gradient-to-b from-white via-pink-50/20 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-32 px-6 md:px-12 flex flex-col justify-center overflow-hidden font-sans transition-colors duration-300">
      
      {/* Background Soft Floating Glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 -right-32 h-[450px] w-[450px] rounded-full bg-[#ff4d79]/10 dark:bg-[#ff4d79]/5 blur-[140px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 -left-32 h-[450px] w-[450px] rounded-full bg-rose-500/5 dark:bg-rose-500/5 blur-[140px] pointer-events-none" 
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
            Milestones
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
            Awards & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d79] to-rose-400">Achievements</span>
          </h2>
          <div className="mt-4 h-1.5 w-24 mx-auto rounded-full bg-gradient-to-r from-[#ff4d79] to-rose-400" />
        </motion.div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {awards.map((award, index) => {
            const commentsArray = award.comments 
              ? Object.entries(award.comments).map(([key, val]) => ({ 
                  id: key, 
                  author: val.author || "Anonymous", 
                  visitorId: val.visitorId || "#0000", 
                  text: val.text,
                  timestamp: val.timestamp || 0 
                })) 
              : [];

            return (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="relative overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 rounded-3xl p-7 shadow-xl shadow-pink-500/5 dark:shadow-slate-950/40 hover:border-[#ff4d79]/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* --- WATER WAVE ANIMATION INSIDE CARD BOTTOM --- */}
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
                      fill="url(#award-water)"
                      fillOpacity="0.3"
                    ></path>
                    <defs>
                      <linearGradient id="award-water" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ff4d79" />
                        <stop offset="50%" stopColor="#fb7185" />
                        <stop offset="100%" stopColor="#38bdf8" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                </div>

                <div className="relative z-10">
                  <div 
                    onClick={() => setSelectedImage(award.image)}
                    className="relative h-48 w-full overflow-hidden rounded-2xl mb-5 border border-pink-100 dark:border-slate-800 shadow-inner cursor-pointer group/img"
                    title="Click to view full image"
                  >
                    <img
                      src={award.image}
                      alt={award.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60" />
                    <span className="absolute bottom-3 left-3 px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-[#ff4d79] text-xs font-bold rounded-full border border-white/50 dark:border-slate-700 shadow-sm">
                      Click to View
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-[#ff4d79]/10 dark:bg-[#ff4d79]/20 border border-[#ff4d79]/20 rounded-2xl text-[#ff4d79]">
                      <Trophy size={24} />
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-pink-50 dark:bg-pink-950/50 border border-pink-200 dark:border-pink-900/60 text-[#ff4d79] text-xs font-bold rounded-full">
                      <Sparkles size={14} className="text-[#ff4d79]" />
                      <span>{award.date}</span>
                    </div>
                  </div>

                  <span className="text-xs font-bold uppercase tracking-widest text-[#ff4d79] mb-1 block">
                    {award.category}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1 group-hover:text-[#ff4d79] transition-colors">
                    {award.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-3">
                    {award.issuer}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                    {award.description}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  
                  <div className="flex items-center justify-between text-slate-700 dark:text-slate-300 text-sm">
                    <button
                      onClick={() => handleLike(award.id, award.likes)}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-pink-100 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-slate-800 hover:text-[#ff4d79] transition-all cursor-pointer shadow-sm"
                    >
                      <Heart size={16} className="text-[#ff4d79] fill-[#ff4d79]/20" />
                      <span className="font-bold text-xs">{award.likes}</span>
                    </button>

                    <button
                      onClick={() =>
                        setActiveCommentBox(activeCommentBox === award.id ? null : award.id)
                      }
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-pink-100 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-sky-500 transition-all cursor-pointer shadow-sm"
                    >
                      <MessageSquare size={16} className="text-sky-500" />
                      <span className="font-bold text-xs">({commentsArray.length})</span>
                    </button>
                  </div>

                  {activeCommentBox === award.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3"
                    >
                      <div className="max-h-40 overflow-y-auto space-y-2.5 pr-1 text-xs">
                        {commentsArray.length === 0 ? (
                          <p className="text-slate-400 italic text-center py-2">No comments yet. Be the first!</p>
                        ) : (
                          commentsArray.map((com) => {
                            const isWithin15Minutes = Date.now() - com.timestamp < 15 * 60 * 1000;
                            const isMyComment = com.visitorId === visitorId;

                            return (
                              <div key={com.id} className="bg-white dark:bg-slate-800/90 p-3 rounded-xl border border-pink-100 dark:border-slate-700 shadow-sm space-y-1">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-bold">
                                    <User size={12} className="text-[#ff4d79]" />
                                    <span>{com.author}</span>
                                    <span className="text-[10px] text-slate-400 bg-pink-50 dark:bg-slate-900 px-1.5 py-0.5 rounded-md font-mono">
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
                                      onClick={() => handleUpdateComment(award.id, com.id)}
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

                      <form onSubmit={(e) => handleAddComment(award.id, e)} className="space-y-2 pt-1">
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
                            className="p-2 bg-[#ff4d79] text-white rounded-xl hover:bg-[#e03b65] transition-colors shadow-sm cursor-pointer shadow-[#ff4d79]/30"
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

      {selectedImage && (
        <div 
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-3xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl p-2 border border-pink-100 dark:border-slate-800">
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-900/70 hover:bg-slate-900 text-white rounded-full transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
            <img 
              src={selectedImage} 
              alt="Award Detail" 
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}

    </section>
  );
}