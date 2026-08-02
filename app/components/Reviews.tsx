"use client";

import { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { MessageCircleHeart, Send, User, Loader2, Quote, Sparkles, Edit2, Check, Trash2 } from "lucide-react";
import { db } from "../lib/firebase";
import { ref, onValue, update, push, remove } from "firebase/database";

interface ReviewItem {
  id: string;
  name: string;
  visitorId: string;
  rating: number;
  message: string;
  date: string;
  timestamp: number;
}

export default function Reviews() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [visitorId, setVisitorId] = useState("");

  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    let storedId = localStorage.getItem("portfolio_visitor_code");
    if (!storedId) {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      storedId = `#${randomNum}`;
      localStorage.setItem("portfolio_visitor_code", storedId);
    }
    setVisitorId(storedId);

    const reviewsRef = ref(db, "reviews");
    const unsubscribe = onValue(reviewsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const reviewsArray = Object.entries(data).map(([key, val]: [string, any]) => ({
          id: key,
          name: val.name || "Anonymous",
          visitorId: val.visitorId || "#0000",
          rating: val.rating,
          message: val.message,
          date: val.date || "Recent",
          timestamp: val.timestamp || 0,
        }));
        setReviews(reviewsArray.reverse());
      } else {
        setReviews([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsLoading(true);

    const reviewsRef = ref(db, "reviews");
    const currentDate = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    push(reviewsRef, {
      name,
      visitorId: visitorId,
      rating,
      message,
      date: currentDate,
      timestamp: Date.now(),
    })
      .then(() => {
        setName("");
        setMessage("");
        setRating(5);
      })
      .catch((error) => {
        console.error("Error adding review: ", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleUpdateReview = (reviewId: string) => {
    if (!editText.trim()) return;
    const reviewRef = ref(db, `reviews/${reviewId}`);
    update(reviewRef, { message: editText.trim() });
    setEditingReviewId(null);
    setEditText("");
  };

  // শুধুমাত্র নিজের কমেন্ট ডিলিট করার ফাংশন
  const handleDeleteReview = (reviewId: string, reviewVisitorId: string) => {
    if (reviewVisitorId !== visitorId) {
      alert("You can only delete your own reviews!");
      return;
    }
    if (confirm("Are you sure you want to delete this review?")) {
      const reviewRef = ref(db, `reviews/${reviewId}`);
      remove(reviewRef);
    }
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="reviews" className="relative min-h-screen bg-gradient-to-b from-white via-pink-50/20 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-32 px-6 md:px-12 flex flex-col justify-center overflow-hidden font-sans transition-colors duration-300">
      
      {/* Background Soft Floating Glows */}
      <div className="absolute top-1/4 -left-32 h-[450px] w-[450px] rounded-full bg-[#ff4d79]/10 dark:bg-[#ff4d79]/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 h-[450px] w-[450px] rounded-full bg-sky-500/5 dark:bg-sky-500/5 blur-[140px] pointer-events-none" />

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
            <Sparkles size={14} /> Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
            Visitor <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d79] to-rose-400">Reviews</span>
          </h2>
          <div className="mt-4 h-1.5 w-24 mx-auto rounded-full bg-gradient-to-r from-[#ff4d79] to-rose-400" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Leave a Review Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 rounded-[32px] p-8 md:p-10 shadow-2xl shadow-pink-500/5 dark:shadow-slate-950/40">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>Leave a Review</span>
                <MessageCircleHeart className="text-[#ff4d79]" size={26} />
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 font-medium">
                Share your thoughts about my portfolio, projects, or work experience!
              </p>

              <form onSubmit={handleReviewSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/90 dark:bg-slate-800/90 border border-pink-100 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:border-[#ff4d79] transition-all shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                    Rating (1 to 5 Stars)
                  </label>
                  <div className="flex items-center gap-2 bg-white/90 dark:bg-slate-800/90 border border-pink-100 dark:border-slate-700 rounded-2xl px-4 py-3 shadow-sm">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className={`text-2xl cursor-pointer transition-transform hover:scale-125 ${
                          star <= rating ? "text-amber-400" : "text-slate-300 dark:text-slate-700"
                        }`}
                      >
                        ★
                      </button>
                    ))}
                    <span className="ml-auto font-extrabold text-[#ff4d79] text-sm self-center bg-pink-50 dark:bg-pink-950/50 px-3 py-1 rounded-xl">
                      {rating} / 5
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                    Your Message / Feedback
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your review here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white/90 dark:bg-slate-800/90 border border-pink-100 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:border-[#ff4d79] resize-none transition-all shadow-sm"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#ff4d79] to-rose-500 text-white font-bold text-sm shadow-lg shadow-[#ff4d79]/30 hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Post Review</span>
                      <Send size={16} />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Right Column: Reviews Feed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 rounded-[32px] p-8 md:p-10 shadow-2xl shadow-pink-500/5 dark:shadow-slate-950/40 max-h-[650px] overflow-y-auto space-y-6 custom-scrollbar">
              <div className="flex items-center justify-between pb-4 border-b border-pink-100 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  What People Are Saying
                </h3>
                <span className="px-3 py-1 bg-pink-50 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-900/50 text-[#ff4d79] text-xs font-bold rounded-full">
                  {reviews.length} Reviews
                </span>
              </div>

              {reviews.length === 0 ? (
                <div className="text-center py-20 text-slate-400 italic">
                  No reviews yet. Be the first one to leave a review!
                </div>
              ) : (
                reviews.map((rev) => {
                  const isWithin15Minutes = Date.now() - rev.timestamp < 15 * 60 * 1000;
                  const isMyReview = rev.visitorId === visitorId;

                  return (
                    <motion.div
                      key={rev.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="relative overflow-hidden bg-white/90 dark:bg-slate-800/80 backdrop-blur-sm border border-pink-100 dark:border-slate-700/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group"
                    >
                      <div className="absolute top-4 right-4 text-pink-200 dark:text-slate-700 opacity-40 group-hover:opacity-80 transition-opacity">
                        <Quote size={32} />
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#ff4d79] to-rose-400 text-white flex items-center justify-center font-black shadow-md shadow-[#ff4d79]/30">
                            <User size={20} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-slate-900 dark:text-white text-base">{rev.name}</h4>
                              <span className="text-[10px] text-slate-400 bg-pink-50 dark:bg-slate-900 px-1.5 py-0.5 rounded font-mono">
                                {rev.visitorId}
                              </span>
                            </div>
                            <span className="text-[11px] font-medium text-slate-400">{rev.date}</span>
                          </div>
                        </div>

                        {/* শুধুমাত্র নিজের রিভিউ হলে এবং ১৫ মিনিটের মধ্যে হলে Edit ও Delete বাটন দেখাবে */}
                        {isMyReview && isWithin15Minutes && (
                          <div className="flex items-center gap-3">
                            {editingReviewId !== rev.id && (
                              <button
                                onClick={() => {
                                  setEditingReviewId(rev.id);
                                  setEditText(rev.message);
                                }}
                                className="text-slate-400 hover:text-[#ff4d79] transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer"
                              >
                                <Edit2 size={13} /> Edit
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteReview(rev.id, rev.visitorId)}
                              className="text-slate-400 hover:text-rose-500 transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer"
                            >
                              <Trash2 size={13} /> Delete
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-1 text-amber-400 mb-3">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <span key={i} className="text-sm">★</span>
                        ))}
                      </div>

                      {editingReviewId === rev.id ? (
                        <div className="flex gap-2 pt-1">
                          <input
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="flex-1 bg-white dark:bg-slate-900 border border-[#ff4d79] rounded-xl px-3 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                          <button
                            onClick={() => handleUpdateReview(rev.id)}
                            className="px-3 py-1.5 bg-[#ff4d79] text-white rounded-xl text-xs font-bold hover:bg-[#e03b65] cursor-pointer"
                          >
                            <Check size={14} />
                          </button>
                        </div>
                      ) : (
                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-normal">
                          {rev.message}
                        </p>
                      )}
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}