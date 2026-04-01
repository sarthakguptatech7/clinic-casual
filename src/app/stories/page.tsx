"use client";
import React from "react";
import { motion } from "framer-motion";

const stories = [
  {
    text: "I had severe eczema for 8 years. After 4 months with Dr. Bhadauria, my skin completely cleared. I genuinely cannot believe it.",
    name: "Rahul M.",
    initials: "RM",
    align: "left"
  },
  {
    text: "My daughter was getting sick every single month. Since starting treatment, she's been healthy for over a year. He's a miracle worker honestly.",
    name: "Sunita K.",
    initials: "SK",
    badge: "Children's Health",
    align: "right"
  },
  {
    text: "Tried everything for my hair loss. Oils, shampoos, you name it. Dr. Bhadauria's the only thing that actually worked. New growth visible in 3 months.",
    name: "Priya S.",
    initials: "PS",
    align: "left"
  },
  {
    text: "I was dependent on inhalers for my asthma since childhood. Two years of constitutional homoeopathy and I run without breathing issues.",
    name: "Vikram R.",
    initials: "VR",
    badge: "Respiratory",
    align: "left"
  },
  {
    text: "My migraines were debilitating. Now I barely get a mild headache once every few months.",
    name: "Anita V.",
    initials: "AV",
    align: "right"
  },
  {
    text: "Suffered from chronic acidity and IBS. Digestive issues are completely gone. Plus the sweet pills are a bonus!",
    name: "Deepak S.",
    initials: "DS",
    badge: "Digestion",
    align: "left"
  }
];

function Bubble({ story, index }: { story: { text: string; name: string; initials: string; badge?: string; align: string }; index: number }) {
  const isLeft = story.align === "left";
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.15 }}
      className={`flex w-full mb-8 ${isLeft ? "justify-start" : "justify-end"}`}
    >
      <div className={`flex gap-3 max-w-[90%] md:max-w-[85%] ${isLeft ? "flex-row" : "flex-row-reverse"}`}>
        
        {/* Avatar */}
        <div className="shrink-0 mt-auto">
          <div className="w-10 h-10 rounded-full bg-soft-green flex items-center justify-center font-jakarta text-[14px] font-bold text-leaf-green">
            {story.initials}
          </div>
        </div>

        {/* Message */}
        <div className={`flex flex-col ${isLeft ? "items-start" : "items-end"}`}>
          <div
            className={`px-5 py-4 rounded-3xl shadow-soft text-[15px] font-inter leading-relaxed ${
              isLeft 
                ? "bg-white text-off-black rounded-bl-[8px]" 
                : "bg-leaf-green text-white rounded-br-[8px]"
            }`}
          >
            <p>&quot;{story.text}&quot;</p>
          </div>

          <div className={`flex items-center gap-2 mt-2 text-[13px] ${isLeft ? "flex-row" : "flex-row-reverse"}`}>
            <span className="font-medium text-off-black/60">— {story.name}</span>
            {story.badge && <span className="px-2 py-0.5 bg-black/5 rounded-pill text-[11px] font-medium text-off-black/60">{story.badge}</span>}
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default function StoriesPage() {
  return (
    <div className="flex flex-col w-full px-6 max-w-5xl mx-auto pb-32">
      
      {/* Hero */}
      <section className="mt-16 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 bg-soft-green text-leaf-green font-jakarta text-xs font-bold rounded-pill mb-4 border border-leaf-green/20">
            TESTIMONIALS
          </span>
          <h1 className="font-jakarta text-[40px] md:text-[52px] font-bold text-off-black leading-tight mb-4">
            Real people.<br className="md:hidden" /> Real healing.
          </h1>
          <p className="font-inter text-[18px] text-off-black/70 max-w-xl mx-auto">
            We let the results speak for themselves. Here are unedited stories from the patients whose lives have changed.
          </p>
        </motion.div>
      </section>

      {/* Masonry-style Grid (using CSS columns) */}
      <section className="w-full">
        {/* We use standard flex layout on small screens, and CSS columns on md */}
        <div className="w-full md:columns-2 gap-8 space-y-8 md:space-y-0 text-left">
          {/* Workaround for CSS columns breaking flex items ungracefully */}
          {stories.map((story, i) => (
            <div key={i} className="break-inside-avoid mb-8 md:mb-10">
              <Bubble story={story} index={i} />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
