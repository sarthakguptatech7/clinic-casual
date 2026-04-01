"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import MagneticButton from "../ui/MagneticButton";

export default function HeroSection() {
  const [isHoveringCluster, setIsHoveringCluster] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 0);
  }, []);

  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center bg-pure-white overflow-hidden">
      {/* Subtle Dot Grid */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 0.04 : 0 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(var(--off-black) 2px, transparent 0)",
          backgroundSize: "20px 20px"
        }}
      />

      <div className="relative z-10 w-full max-w-5xl px-6 mx-auto flex flex-col md:flex-row items-center justify-between gap-12 pt-10">
        
        {/* Left: Text Content (55%) */}
        <div className="w-full md:w-[55%] flex flex-col items-start gap-5">
          {/* Shimmer Badge */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
            className="group relative overflow-hidden flex items-center gap-2 bg-leaf-green text-white px-3 py-1.5 rounded-pill shadow-btn cursor-default"
          >
            <span className="text-sm">🌿</span>
            <span className="font-jakarta text-xs font-semibold whitespace-nowrap">Shahjahanpur&apos;s Favourite Clinic</span>
            
            {/* Shimmer Effect */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_4s_infinite_ease-in-out_2s] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
          </motion.div>

          {/* Headline */}
          <div className="flex flex-col gap-1 w-full">
            <motion.h1 
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
              className="font-jakarta text-5xl md:text-[52px] font-bold text-off-black leading-[1.1] tracking-tight"
            >
              Feel better.
            </motion.h1>
            <motion.div
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.45 }}
              className="relative inline-flex flex-col w-fit"
            >
              <h1 className="font-jakarta text-5xl md:text-[52px] font-bold text-off-black leading-[1.1] tracking-tight">
                Actually better.
              </h1>
              {/* Wavy Underline */}
              <div className="absolute -bottom-2 left-0 w-full overflow-hidden">
                <svg width="100%" height="12" viewBox="0 0 200 12" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <motion.path 
                    d="M1 9.5C25 9.5 35 2.5 50 2.5C65 2.5 75 9.5 100 9.5C125 9.5 135 2.5 150 2.5C165 2.5 175 9.5 200 9.5" 
                    stroke="var(--leaf-green)" 
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, ease: "easeInOut", delay: 1.2 }}
                  />
                </svg>
              </div>
            </motion.div>
          </div>

          {/* Sub-headline */}
          <motion.p 
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.7 }}
            className="font-inter text-[15px] text-off-black/70 leading-[1.8] max-w-md mt-2"
          >
            Dr. Bhadauria has been healing Shahjahanpur naturally for 25+ years. No side effects, no shortcuts — just your body doing what it&apos;s meant to.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.08, delayChildren: 0.9 }
              }
            }}
            className="flex flex-wrap items-center gap-6 mt-4"
          >
            <motion.div variants={{ hidden: { scale: 0.95, opacity: 0 }, visible: { scale: 1, opacity: 1 } }}>
              <MagneticButton power={0.2}>
                <Link href="/book" className="flex items-center justify-center h-12 px-6 bg-leaf-green text-white rounded-pill font-bold text-[15px] shadow-btn hover:shadow-strong transition-all hover:bg-leaf-green/90 active:scale-95">
                  Book a Consultation
                </Link>
              </MagneticButton>
            </motion.div>

            <motion.div variants={{ hidden: { scale: 0.95, opacity: 0 }, visible: { scale: 1, opacity: 1 } }}>
              <Link href="#how-it-works" className="group flex items-center gap-2 text-[15px] font-medium text-off-black hover:text-leaf-green transition-colors">
                <span>See How It Works</span>
                <span className="transform transition-transform duration-150 group-hover:translate-x-1">→</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Floating Card Cluster (45%) */}
        <div className="w-full md:w-[45%] flex justify-end md:justify-center mt-12 md:mt-0 relative h-[320px] md:h-[400px]">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 1.0 } }
            }}
            className="relative w-full max-w-[320px] h-full flex items-center justify-center cursor-pointer"
            onMouseEnter={() => setIsHoveringCluster(true)}
            onMouseLeave={() => setIsHoveringCluster(false)}
          >
            {/* Card 1 (Back left) */}
            <motion.div 
              variants={{ hidden: { opacity: 0, rotate: 0, y: 20 }, visible: { opacity: 1, rotate: -3, y: 0 } }}
              animate={isHoveringCluster ? { rotate: -6, x: -20, y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } } : { rotate: -3, x: 0, y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="absolute z-10 w-[260px] p-5 bg-white rounded-[20px] shadow-soft flex items-center gap-3 border border-black/5"
            >
              <span className="text-xl">🌿</span>
              <span className="font-jakarta text-[15px] font-bold text-off-black">25 years of practice</span>
            </motion.div>

            {/* Card 3 (Front right stat card) */}
            <motion.div 
              variants={{ hidden: { opacity: 0, rotate: 0, y: 20 }, visible: { opacity: 1, rotate: 2, y: 0 } }}
              animate={isHoveringCluster ? { rotate: 6, x: 20, y: -2, transition: { type: "spring", stiffness: 300, damping: 20 } } : { rotate: 2, x: 0, y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="absolute z-30 bottom-10 right-0 w-[240px] p-5 bg-white rounded-[20px] shadow-soft border border-black/5 flex flex-col gap-1"
            >
              <div className="font-mono text-xl font-bold text-leaf-green">10,000+ 🌟</div>
              <div className="font-inter text-sm text-muted-sage">Patients healed</div>
            </motion.div>

            {/* Card 2 (Center Main Card) */}
            <motion.div 
              variants={{ hidden: { opacity: 0, rotate: 0, y: 20 }, visible: { opacity: 1, rotate: 0, y: 0 } }}
              animate={isHoveringCluster ? { rotate: 0, x: 0, y: -12, scale: 1.02, transition: { type: "spring", stiffness: 300, damping: 20 } } : { rotate: 0, x: 0, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="absolute z-20 w-[280px] p-6 bg-white rounded-[20px] shadow-strong border border-black/5 flex flex-col gap-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-soft-green flex items-center justify-center text-xl font-bold text-leaf-green">
                  DB
                </div>
                <div className="flex flex-col">
                  <span className="font-jakarta text-lg font-bold text-off-black">Dr. Bhadauria</span>
                  <span className="font-inter text-[13px] text-muted-sage">Homoeopathic Physician</span>
                </div>
              </div>
              <Link href="/book" className="flex items-center justify-between w-full p-3 bg-soft-green rounded-xl group hover:bg-leaf-green transition-colors">
                <span className="font-jakarta text-sm font-semibold text-leaf-green group-hover:text-white transition-colors">Book Now</span>
                <span className="text-leaf-green group-hover:text-white transform transition-all duration-150 group-hover:translate-x-1">→</span>
              </Link>
            </motion.div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
