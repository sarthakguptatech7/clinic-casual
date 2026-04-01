"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface BubbleProps {
  delay: number;
  align: "left" | "right";
  text: string;
  name: string;
  initials: string;
  rating?: boolean;
  badge?: string;
}

function ChatBubble({ delay, align, text, name, initials, rating, badge }: BubbleProps) {
  const [phase, setPhase] = useState<"hidden" | "typing" | "shown">("hidden");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    // Start typing after global delay
    const t1 = setTimeout(() => {
      setPhase("typing");
    }, delay);

    // Show message after 600ms of typing
    const t2 = setTimeout(() => {
      setPhase("shown");
    }, delay + 600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isInView, delay]);

  const isLeft = align === "left";

  return (
    <div ref={ref} className={`flex w-full mb-6 ${isLeft ? "justify-start" : "justify-end"}`}>
      <div className={`flex gap-3 max-w-[85%] md:max-w-[70%] ${isLeft ? "flex-row" : "flex-row-reverse"}`}>
        
        {/* Avatar */}
        <div className="shrink-0 mt-auto">
          <AnimatePresence>
            {phase !== "hidden" && (
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-10 h-10 rounded-full bg-soft-green flex items-center justify-center font-jakarta text-[14px] font-bold text-leaf-green"
              >
                {initials}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Message Area */}
        <div className={`flex flex-col ${isLeft ? "items-start" : "items-end"}`}>
          
          <AnimatePresence mode="wait">
            {phase === "typing" && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`px-4 py-3 rounded-2xl bg-white shadow-sm flex items-center gap-1 ${isLeft ? "rounded-bl-sm" : "rounded-br-sm"}`}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    className="w-1.5 h-1.5 bg-black/20 rounded-full"
                  />
                ))}
              </motion.div>
            )}

            {phase === "shown" && (
              <motion.div
                key="msg"
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`relative px-5 py-3.5 rounded-2xl shadow-sm text-[15px] font-inter leading-relaxed ${
                  isLeft 
                    ? "bg-white text-off-black rounded-bl-sm" 
                    : "bg-leaf-green text-white rounded-br-sm"
                }`}
              >
                <p>&quot;{text}&quot;</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Metadata below bubble */}
          <AnimatePresence>
            {phase === "shown" && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={`flex items-center gap-2 mt-1.5 text-[13px] ${isLeft ? "flex-row" : "flex-row-reverse"}`}
              >
                <span className="font-medium text-off-black/60">— {name}</span>
                {rating && <span className="text-[12px]">⭐⭐⭐⭐⭐</span>}
                {badge && <span className="px-2 py-0.5 bg-white/50 border border-black/5 rounded-pill text-[11px] font-medium text-off-black/60 backdrop-blur-sm">{badge}</span>}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

export default function TestimonialsChat() {
  return (
    <section className="w-full bg-cool-grey py-24 mb-24 overflow-hidden rounded-t-[40px] md:rounded-none">
      <div className="max-w-[720px] mx-auto px-6 flex flex-col items-center">
        
        <h2 className="font-jakarta text-[32px] font-bold text-off-black mb-12 text-center w-full">
          What people are saying 💬
        </h2>

        <div className="w-full flex flex-col relative z-10 mb-10">
          <ChatBubble 
            delay={100} 
            align="left" 
            text="I had eczema for 8 years. After 4 months with Dr. Bhadauria, my skin completely cleared. I genuinely cannot believe it."
            name="Rahul M."
            initials="RM"
            rating
          />
          <ChatBubble 
            delay={900} 
            align="right" 
            text="My daughter was getting sick every single month. Since starting treatment, she's been healthy for over a year. He's a miracle worker honestly."
            name="Sunita K."
            initials="SK"
            badge="Children's Health"
          />
          <ChatBubble 
            delay={1700} 
            align="left" 
            text="Tried everything for my hair loss. Oils, shampoos, you name it. Dr. Bhadauria's the only thing that actually worked."
            name="Priya S."
            initials="PS"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 2.2 }}
        >
          <Link href="/stories" className="inline-flex items-center justify-center h-10 px-6 bg-white shrink-0 rounded-pill font-jakarta text-[14px] font-medium text-off-black border border-black/5 shadow-btn hover:shadow-soft transition-all active:scale-95 group">
            See all patient stories 
            <span className="ml-2 transform transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
