"use client";
import { motion } from "framer-motion";

const conditions = [
  "Skin Conditions", "Hair Loss", "Anxiety", "Digestive Issues", 
  "Asthma", "Migraines", "Arthritis", "Kids' Health", 
  "Hormones", "Chronic Fatigue"
];

export default function ConditionTicker() {
  return (
    <section className="w-full max-w-5xl px-6 mx-auto mt-8 mb-24">
      <div className="relative flex items-center bg-soft-green h-14 rounded-pill overflow-hidden w-full group">
        <motion.div
          animate={{ x: [0, "-50%"] }}
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
          className="flex whitespace-nowrap items-center w-max"
          // We can't easily dynamically change framer-motion transition via hover purely in CSS without JS state, 
          // but we can use plain CSS custom properties or just let Framer Motion handle it.
          // Using a CSS class for the hover speed adjustment:
          style={{ animationPlayState: "running" }}
        >
          {/* Repeat 4 times for infinite seamless scroll */}
          {[...conditions, ...conditions, ...conditions, ...conditions].map((cond, i) => (
            <div key={i} className="flex items-center">
              <span className="font-jakarta text-[14px] text-off-black mx-4">{cond}</span>
              <span className="text-[12px] opacity-80">🌿</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
