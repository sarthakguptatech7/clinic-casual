"use client";
import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function AboutPage() {
  const timelineRef = useRef(null);
  
  // Create a scroll motion value connected to the timeline container
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 400, damping: 90 });

  return (
    <div className="flex flex-col w-full px-6 max-w-5xl mx-auto pb-32">
      
      {/* Hero */}
      <section className="min-h-[60vh] flex flex-col items-center justify-center text-center mt-12 mb-20 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-32 h-32 rounded-full bg-soft-green text-leaf-green flex text-4xl font-bold items-center justify-center mb-8 shadow-glow relative"
        >
          DB
          <div className="absolute inset-0 border border-leaf-green/20 rounded-full animate-[ping_3s_infinite]" />
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-jakarta text-[40px] md:text-[52px] font-bold text-off-black leading-tight mb-6"
        >
          Meet Dr. Bhadauria.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-inter text-[18px] md:text-[20px] text-off-black/70 max-w-2xl leading-relaxed"
        >
          For over two decades, he&apos;s been quietly healing families in Shahjahanpur. No rushing. No masking symptoms. Just deep listening and natural remedies.
        </motion.p>
      </section>

      {/* Values Cards */}
      <section className="w-full grid md:grid-cols-3 gap-6 mb-32">
        <ValueCard 
          icon="👂" 
          title="Listen first" 
          desc="Your first consultation will take time. We need to hear your entire story to find the exact remedy that works for your body." 
          delay={0.1} 
        />
        <ValueCard 
          icon="🌱" 
          title="Heal naturally" 
          desc="Homoeopathy works alongside your body's innate healing systems. We don't force suppression; we stimulate recovery." 
          delay={0.2} 
        />
        <ValueCard 
          icon="⏳" 
          title="No shortcuts" 
          desc="True healing takes patience. We aim to fix the root cause so you don't keep coming back for the same problems." 
          delay={0.3} 
        />
      </section>

      {/* Timeline */}
      <section className="relative w-full max-w-3xl mx-auto pt-10" ref={timelineRef}>
        <div className="text-center mb-24">
          <h2 className="font-jakarta text-[32px] font-bold text-off-black">The Journey</h2>
        </div>

        {/* The SVG Line */}
        <div className="absolute left-8 md:left-1/2 top-40 bottom-0 w-1 md:-translate-x-1/2 bg-black/5 rounded-full overflow-hidden origin-top">
          <motion.div 
            style={{ scaleY: pathLength }} 
            className="w-full h-full bg-leaf-green origin-top"
          />
        </div>

        <div className="flex flex-col gap-24 relative z-10">
          <TimelineNode 
            year="1999"
            title="Graduated BHMS"
            desc="Completed rigorous homoeopathic training, understanding the core philosophy of 'Like cures like'."
            align="left"
          />
          <TimelineNode 
            year="2003"
            title="Opened Vikrant Clinic"
            desc="Started practice in Shahjahanpur with a simple goal: provide a place where patients are heard."
            align="right"
          />
          <TimelineNode 
            year="2015"
            title="10,000+ Patients"
            desc="A milestone of trust. Thousands of chronic conditions managed naturally without side effects."
            align="left"
          />
          <TimelineNode 
            year="Today"
            title="A modern approach"
            desc="Bringing 25 years of diagnostic intuition to a modern, accessible practice for everyone."
            align="right"
          />
        </div>
      </section>
      
    </div>
  );
}

{/* Subcomponents */}
function ValueCard({ icon, title, desc, delay }: { icon: string, title: string, desc: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className="bg-white p-8 rounded-[20px] shadow-soft border border-black/5 flex flex-col items-start gap-4 hover:-translate-y-1 hover:shadow-glow transition-all duration-300 group"
    >
      <div className="w-12 h-12 bg-soft-green rounded-[12px] flex items-center justify-center text-2xl group-hover:bg-leaf-green group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <h3 className="font-jakarta text-[20px] font-bold text-off-black">{title}</h3>
      <p className="font-inter text-[15px] text-off-black/70 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function TimelineNode({ year, title, desc, align }: { year: string, title: string, desc: string, align: "left" | "right" }) {
  const isLeft = align === "left";
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
      className={`relative flex items-center justify-start md:justify-${isLeft ? 'end' : 'start'} w-full pl-20 md:pl-0`}
    >
      {/* Circle point - absolute positioned slightly offset for mobile, centered for desktop */}
      <div className="absolute left-[30px] md:left-1/2 w-4 h-4 rounded-full border-4 border-white bg-leaf-green shadow-sm transform -translate-x-1/2 z-20" />
      
      {/* Content wrapper taking half width on desktop */}
      <div className={`w-full md:w-1/2 ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16 md:ml-auto md:text-left'} flex flex-col`}>
        <span className="font-mono text-[14px] font-bold text-leaf-green mb-1">{year}</span>
        <h3 className="font-jakarta text-[22px] font-bold text-off-black mb-2">{title}</h3>
        <p className="font-inter text-[15px] text-off-black/70 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}
