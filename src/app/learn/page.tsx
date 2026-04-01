"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

const myths = [
  {
    myth: "Homoeopathy acts very slowly.",
    fact: "False. In acute illnesses (fevers, coughs, diarrhea), remedies act rapidly, often within hours. For chronic diseases that you've had for years, true healing takes time, as it treats the root cause rather than suppressing symptoms."
  },
  {
    myth: "It's just placebo sugar pills.",
    fact: "False. While the vehicle is often a sweet pill, the active medicinal substance is highly potentized through a scientific dilution and succussion process. It works on infants, animals, and even in cellular studies — none of which are susceptible to placebo."
  },
  {
    myth: "You have to follow extremely strict diets (no onion/garlic).",
    fact: "Modern understanding shows this is unnecessary for most remedies. While strong-smelling substances right before/after the dose can interfere with sublingual absorption, you don't need to quit your normal diet permanently."
  },
  {
    myth: "You can't take allopathic medicine alongside it.",
    fact: "If you are on life-saving drugs (BP, diabetes, thyroid), you MUST NOT stop them abruptly. Homoeopathy can be used safely as an adjunct therapy until your doctor decides to taper your conventional medication based on tests."
  }
];

function FlipCard({ myth, fact, index }: { myth: string; fact: string; index: number }) {
  const [isFlipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative w-full h-[220px] md:h-[200px] cursor-pointer group perspective-1000"
      onClick={() => setFlipped(!isFlipped)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        className="w-full h-full relative preserve-3d"
      >
        {/* Front */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-white rounded-[24px] shadow-sm border border-black/5 p-8 flex flex-col justify-center items-center text-center hover:shadow-glow transition-shadow">
          <span className="inline-block px-2.5 py-1 bg-red-50 text-red-500 font-jakarta text-[11px] font-bold rounded-pill mb-4">
            MYTH
          </span>
          <h3 className="font-jakarta text-[18px] md:text-[20px] font-bold text-off-black leading-snug">
            &quot;{myth}&quot;
          </h3>
          <p className="absolute bottom-5 font-inter text-[13px] text-off-black/40 group-hover:text-leaf-green transition-colors">
            Tap to reveal fact →
          </p>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden bg-leaf-green rounded-[24px] shadow-strong flex flex-col justify-center items-center text-center p-8 px-10"
          style={{ transform: "rotateY(180deg)" }}
        >
          <span className="inline-block px-2.5 py-1 bg-white/20 text-white font-jakarta text-[11px] font-bold rounded-pill mb-4 border border-white/20">
            FACT
          </span>
          <p className="font-inter text-[15px] text-white/95 leading-relaxed">
            {fact}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function LearnPage() {
  return (
    <div className="flex flex-col w-full px-6 max-w-4xl mx-auto pb-32">
      
      {/* Hero */}
      <section className="mt-16 mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-4xl mb-6 block">📚</span>
          <h1 className="font-jakarta text-[40px] md:text-[52px] font-bold text-off-black leading-tight mb-4">
            Homoeopathy 101.
          </h1>
          <p className="font-inter text-[18px] text-off-black/70 max-w-xl mx-auto">
            There are a lot of misconceptions out there. Let&apos;s clear the air and look at how natural healing actually works.
          </p>
        </motion.div>
      </section>

      {/* Interactive Flip Cards Grid */}
      <style dangerouslySetInnerHTML={{ __html: `
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}} />

      <section className="grid md:grid-cols-2 gap-6 w-full relative z-10 mb-20">
        {myths.map((item, i) => (
          <FlipCard key={i} myth={item.myth} fact={item.fact} index={i} />
        ))}
      </section>

      {/* Small FAQ */}
      <section className="w-full max-w-2xl mx-auto">
        <h2 className="font-jakarta text-[24px] font-bold text-off-black mb-8 text-center">
          How our treatment works
        </h2>
        
        <div className="space-y-8">
          <div className="border-l-2 border-leaf-green pl-6">
            <h3 className="font-jakarta text-[18px] font-bold text-off-black mb-2">1. The deep dive</h3>
            <p className="font-inter text-[15px] text-off-black/70">The first consultation takes time. We analyze your medical history, mental state, diet, and sleep patterns. It&apos;s a full system diagnostic.</p>
          </div>
          <div className="border-l-2 border-leaf-green pl-6">
            <h3 className="font-jakarta text-[18px] font-bold text-off-black mb-2">2. Constitutional remedy</h3>
            <p className="font-inter text-[15px] text-off-black/70">Based on the analysis, a single remedy—or a specific protocol—is prescribed. It&apos;s not generic; it&apos;s mapped precisely to your genome&apos;s expression.</p>
          </div>
          <div className="border-l-2 border-leaf-green pl-6">
            <h3 className="font-jakarta text-[18px] font-bold text-off-black mb-2">3. Healing arc</h3>
            <p className="font-inter text-[15px] text-off-black/70">Follow-ups track the direction of cure. Homoeopathy follows Hering&apos;s Law: healing occurs from top to bottom, from within outward, and in reverse order of symptom appearance.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
