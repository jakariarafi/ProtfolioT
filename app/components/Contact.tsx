"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Mail, MapPin, Phone, Send, Sparkles, CheckCircle2, Loader2 } from "lucide-react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsLoading(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "313043c0-8793-4ab6-aad2-0ccc16eba673",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name}`,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });

        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      } else {
        alert("Something went wrong! Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Network error! Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="relative min-h-screen bg-gradient-to-b from-white via-pink-50/20 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-32 px-6 md:px-12 flex flex-col justify-center overflow-hidden font-sans transition-colors duration-300">
      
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
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d79] to-rose-400">Connect</span>
          </h2>
          <div className="mt-4 h-1.5 w-24 mx-auto rounded-full bg-gradient-to-r from-[#ff4d79] to-rose-400" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 rounded-3xl p-8 md:p-10 shadow-xl shadow-pink-500/5 dark:shadow-slate-950/40">
              
              {/* Water Wave Animation */}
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
                    fill="url(#contact-water)"
                    fillOpacity="0.3"
                  ></path>
                  <defs>
                    <linearGradient id="contact-water" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ff4d79" />
                      <stop offset="50%" stopColor="#fb7185" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                </motion.svg>
              </div>

              <div className="relative z-10 space-y-6">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Contact Information
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium">
                  Feel free to reach out for collaboration, opportunities, or just a friendly chat about technology and development!
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-4 p-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-pink-100 dark:border-slate-700 shadow-sm">
                    <div className="p-3 bg-[#ff4d79]/10 dark:bg-[#ff4d79]/20 rounded-xl text-[#ff4d79]">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase">Email</p>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">22201097@uap-bd.edu</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-pink-100 dark:border-slate-700 shadow-sm">
                    <div className="p-3 bg-[#ff4d79]/10 dark:bg-[#ff4d79]/20 rounded-xl text-[#ff4d79]">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase">Phone</p>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">+880 1515-898884</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-pink-100 dark:border-slate-700 shadow-sm">
                    <div className="p-3 bg-[#ff4d79]/10 dark:bg-[#ff4d79]/20 rounded-xl text-[#ff4d79]">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase">Location</p>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Tejgaon, Dhaka-1208, Bangladesh</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 rounded-3xl p-8 md:p-10 shadow-xl shadow-pink-500/5 dark:shadow-slate-950/40">
              
              {/* Water Wave Animation */}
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
                    fill="url(#contact-water-form)"
                    fillOpacity="0.3"
                  ></path>
                  <defs>
                    <linearGradient id="contact-water-form" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ff4d79" />
                      <stop offset="50%" stopColor="#fb7185" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                </motion.svg>
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                  <span>Send a Message</span>
                  <Sparkles size={20} className="text-[#ff4d79]" />
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 font-medium">
                  Got a project in mind or want to discuss opportunities? Drop a message below!
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 shadow-sm">
                      <CheckCircle2 size={48} />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">Message Sent Successfully!</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm">
                      Thank you for reaching out. I will get back to you as soon as possible.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-pink-100 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:border-[#ff4d79] transition-all shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-pink-100 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:border-[#ff4d79] transition-all shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                        Your Message
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Write your message here..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-pink-100 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:border-[#ff4d79] transition-all shadow-sm resize-none"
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
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={16} />
                        </>
                      )}
                    </motion.button>
                  </form>
                )}

              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}