"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircleHeart, Send, X, Sparkles } from "lucide-react";

type Message = {
  sender: "user" | "bot";
  text: string;
};

export default function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      sender: "bot", 
      text: "Hi! 😊 How can I help you?" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    const newMessages = [...messages, { sender: "user" as const, text: userMsg }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    try {
      const formattedHistory = newMessages.map((msg) => ({
        role: msg.sender === "user" ? "user" : "model",
        parts: [{ text: msg.text }]
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: formattedHistory }),
      });

      const data = await res.json();
      setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: "bot", text: "Connection error!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-[99999] font-sans">
      
      {/* Floating Chat Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative p-4 rounded-full bg-gradient-to-tr from-[#ff4d79] via-rose-400 to-pink-300 text-white shadow-2xl shadow-[#ff4d79]/60 cursor-pointer flex items-center justify-center border-2 border-white/30"
      >
        <MessageCircleHeart size={28} />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-400 border-2 border-white"></span>
        </span>
      </motion.button>

      {/* Chat Window Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-[320px] md:w-[360px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-pink-100 dark:border-slate-800 rounded-[32px] shadow-2xl shadow-slate-900/40 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-[#ff4d79] to-rose-400 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/60 bg-white/20 flex items-center justify-center shadow-md">
                    <img src="/image.png" alt="Trisha" className="w-full h-full object-cover" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#ff4d79] rounded-full animate-pulse" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm flex items-center gap-1.5">
                    Trisha's AI <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full font-normal">Active</span>
                  </h4>
                  <span className="text-[10px] opacity-90 flex items-center gap-1 font-medium">
                    <Sparkles size={10} /> Online & Ready
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Body */}
            <div className="p-4 h-72 overflow-y-auto space-y-3 text-xs custom-scrollbar bg-slate-50/50 dark:bg-slate-900/50">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#ff4d79] text-white rounded-br-none shadow-md shadow-[#ff4d79]/20 font-medium"
                        : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none border border-pink-100 dark:border-slate-700 shadow-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 text-slate-400 p-3 rounded-2xl rounded-bl-none border border-pink-100 dark:border-slate-700 text-xs italic flex items-center gap-1.5 shadow-sm">
                    <span className="animate-bounce">•</span>
                    <span className="animate-bounce [animation-delay:0.2s]">•</span>
                    <span className="animate-bounce [animation-delay:0.4s]">•</span>
                    AI is thinking...
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-pink-100 dark:border-slate-800 flex gap-2 bg-white dark:bg-slate-900">
              <input
                type="text"
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-slate-50 dark:bg-slate-800 border border-pink-100 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#ff4d79] transition-all"
              />
              <button
                type="submit"
                className="p-2.5 bg-[#ff4d79] text-white rounded-xl hover:bg-[#e03b65] transition-colors cursor-pointer shadow-md shadow-[#ff4d79]/30 flex items-center justify-center"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}