"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import MagneticButton from "../ui/MagneticButton";

const CHIPS = [
  "Acne", "Eczema", "Hair Loss", "Anxiety", "Stress", "Asthma", "IBS", 
  "Migraine", "Arthritis", "Low Energy", "Kids' Cough", "Thyroid", 
  "Hormonal Issues", "Psoriasis", "Poor Sleep", "Chronic Pain", "Hair Thinning", "Skin Allergy"
];

export default function ConditionFilter() {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggleChip = (chip: string) => {
    const next = new Set(selected);
    if (next.has(chip)) {
      next.delete(chip);
    } else {
      next.add(chip);
    }
    setSelected(next);
  };

  return (
    <section className="w-full max-w-5xl px-6 mx-auto mb-32 flex flex-col items-center">
      <div className="text-center mb-10">
        <h2 className="font-jakarta text-4xl md:text-[36px] font-bold text-off-black mb-3">What&apos;s going on?</h2>
        <p className="font-inter text-[15px] text-off-black/70">Tap what you&apos;re dealing with and see how we can help 👇</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto">
        {CHIPS.map((chip) => {
          const isSelected = selected.has(chip);
          return (
            <button
              key={chip}
              onClick={() => toggleChip(chip)}
              className={`relative flex items-center h-9 px-4 rounded-pill font-jakarta text-[14px] transition-all duration-150 ease-out border ${
                isSelected 
                  ? "bg-leaf-green text-white border-leaf-green shadow-btn scale-105" 
                  : "bg-white text-off-black border-black/10 hover:border-leaf-green/50 hover:bg-soft-green"
              }`}
            >
              <AnimatePresence>
                {isSelected && (
                  <motion.span 
                    initial={{ scale: 0, width: 0, marginRight: 0 }}
                    animate={{ scale: 1, width: "auto", marginRight: 6 }}
                    exit={{ scale: 0, width: 0, marginRight: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="flex-shrink-0"
                  >
                    ✅
                  </motion.span>
                )}
              </AnimatePresence>
              {chip}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {selected.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="w-full max-w-2xl mt-12 bg-white rounded-[20px] shadow-strong p-8 border border-leaf-green/20 text-center"
          >
            <h3 className="font-jakarta text-xl font-bold text-off-black mb-2">
              We can help with {Array.from(selected).slice(0, 3).join(", ")}
              {selected.size > 3 && ` and ${selected.size - 3} more`}.
            </h3>
            <p className="font-inter text-[15px] text-off-black/70 mb-6 max-w-lg mx-auto leading-relaxed">
              {selected.size >= 3 
                ? "You've got a lot going on. One comprehensive consultation can address all of these. We don't mask symptoms, we heal the root cause naturally."
                : "Dr. Bhadauria has specific homoeopathic protocols designed for these exact issues. Safe, natural, and side-effect free."}
            </p>
            
            <MagneticButton power={0.2}>
              <Link href="/book" className="inline-flex items-center justify-center h-12 px-8 bg-leaf-green text-white rounded-pill font-bold text-[15px] shadow-btn hover:shadow-glow transition-all hover:bg-leaf-green/90 active:scale-95">
                Book for These Issues <span className="ml-2">→</span>
              </Link>
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
