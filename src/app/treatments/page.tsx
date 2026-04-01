"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const treatments = [
  {
    id: "skin",
    icon: "✨",
    title: "Skin Conditions",
    summary: "Eczema, Psoriasis, Acne, Warts",
    content: "Skin issues are rarely just on the surface. They are reflections of internal imbalances. Homoeopathy doesn't use steroid creams to push the disease inside; instead, we stimulate your immunity to clear the skin outwards naturally. Safe for delicate skin and long-term remission."
  },
  {
    id: "respiratory",
    icon: "🫁",
    title: "Respiratory & Allergies",
    summary: "Asthma, Chronic Cough, Rhinitis",
    content: "Tired of relying on inhalers and anti-allergens? We treat hyper-reactive immune systems by teaching the body to tolerate allergens safely. Many of our patients experience entire seasons without a single sneezing fit or asthma flare-up after a full course."
  },
  {
    id: "kids",
    icon: "🧸",
    title: "Child Health",
    summary: "Low immunity, Colic, Teething, Tonsillitis",
    content: "Homoeopathic sweet pills are every child's favourite medicine. They are gentle, non-toxic, and incredibly effective for recurrent childhood infections. We help build robust immunity so they stop catching every bug going around the playground."
  },
  {
    id: "pain",
    icon: "🦴",
    title: "Chronic Pain",
    summary: "Arthritis, Migraines, Back Ache",
    content: "Living with pain drains your energy. While painkillers just blunt the sensation, homoeopathy addresses the underlying inflammation and tissue degradation, aiming to restore mobility and offer lasting relief without gastrointestinal side effects."
  },
  {
    id: "mental",
    icon: "🧠",
    title: "Mental Wellbeing",
    summary: "Anxiety, Insomnia, Chronic Fatigue",
    content: "The mind and body are profoundly linked. If you're carrying chronic stress, grief, or anxiety, physical symptoms will manifest. Our remedies act on a deep psychosomatic level, gently restoring emotional equilibrium and deep, restful sleep."
  }
];

export default function TreatmentsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(treatments[0].id);

  return (
    <div className="flex flex-col w-full px-6 max-w-4xl mx-auto pb-32">
      
      {/* Hero */}
      <section className="mt-16 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 bg-soft-green text-leaf-green font-jakarta text-xs font-bold rounded-pill mb-4 border border-leaf-green/20">
            OUR EXPERTISE
          </span>
          <h1 className="font-jakarta text-[40px] md:text-[52px] font-bold text-off-black leading-tight mb-4">
            What we treat.
          </h1>
          <p className="font-inter text-[18px] text-off-black/70 max-w-xl mx-auto">
            We don&apos;t just treat the disease name. We treat the person encountering it. Here are the core areas where our patients see the best results.
          </p>
        </motion.div>
      </section>

      {/* Accordion */}
      <section className="w-full flex flex-col gap-4">
        {treatments.map((treatment, i) => {
          const isExpanded = expandedId === treatment.id;

          return (
            <motion.div 
              key={treatment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`w-full overflow-hidden border border-black/5 transition-all duration-300 cursor-pointer 
                ${isExpanded ? 'bg-white rounded-[24px] shadow-soft' : 'bg-white/50 rounded-[16px] hover:bg-white'}
              `}
              onClick={() => setExpandedId(isExpanded ? null : treatment.id)}
            >
              {/* Header */}
              <div className="p-6 md:p-8 flex items-center justify-between gap-4 select-none">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-[12px] flex items-center justify-center text-2xl transition-colors duration-300 ${isExpanded ? 'bg-leaf-green text-white' : 'bg-soft-green text-leaf-green'}`}>
                    {treatment.icon}
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-jakarta text-[20px] md:text-[22px] font-bold text-off-black">{treatment.title}</h3>
                    <p className={`font-inter text-[14px] transition-all duration-300 ${isExpanded ? 'text-leaf-green font-medium' : 'text-off-black/60'}`}>
                      {treatment.summary}
                    </p>
                  </div>
                </div>
                
                <div className="shrink-0 w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-off-black/50">
                  <motion.div
                    animate={{ rotate: isExpanded ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="text-[20px] leading-none mb-0.5"
                  >
                    +
                  </motion.div>
                </div>
              </div>

              {/* Content Panel */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { opacity: 1, height: "auto" },
                      collapsed: { opacity: 0, height: 0 }
                    }}
                    transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                  >
                    <div className="px-6 md:px-8 pb-8 md:pl-[6.5rem]">
                      <div className="w-full h-px bg-black/5 mb-6" />
                      <p className="font-inter text-[15px] text-off-black/80 leading-[1.8]">
                        {treatment.content}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          );
        })}
      </section>
      
    </div>
  );
}
