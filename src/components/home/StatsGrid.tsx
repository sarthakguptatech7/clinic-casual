"use client";
import { useEffect } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const statsVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: [0.32, 0.72, 0, 1] as const
    }
  })
};

const MotionLink = motion(Link);

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const spring = useSpring(0, { duration: 1200, bounce: 0 });
  const display = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export default function StatsGrid() {
  const gridRef = useRef(null);
  const isInView = useInView(gridRef, { once: true, margin: "-100px" });

  return (
    <section className="w-full max-w-5xl px-6 mx-auto mb-24">
      <motion.div 
        ref={gridRef}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-5"
      >
        {/* Cell 1 (2-col span, tall) */}
        <motion.div custom={0} variants={statsVariants} className="md:col-span-2 relative bg-white rounded-[20px] shadow-soft p-8 overflow-hidden border border-black/5">
          <div className="absolute left-0 top-6 bottom-6 w-1 bg-leaf-green rounded-r-full" />
          <h2 className="font-jakarta text-[28px] font-bold text-off-black mb-3">Your health. Our obsession.</h2>
          <p className="font-inter text-[14px] text-off-black/70 max-w-md leading-relaxed">
            Dr. Bhadauria has spent 25 years perfecting the art of listening — actually listening — to understand what your body is really saying.
          </p>
        </motion.div>

        {/* Cell 2 (1-col) */}
        <motion.div custom={1} variants={statsVariants} className="bg-soft-green rounded-[20px] p-8 flex flex-col justify-center border border-leaf-green/10">
          <div className="font-mono text-5xl font-bold text-leaf-green mb-1">
            <AnimatedNumber value={25} />+
          </div>
          <div className="font-inter text-[13px] text-muted-sage">Years healing</div>
        </motion.div>

        {/* Cell 3 (1-col) */}
        <motion.div custom={2} variants={statsVariants} className="bg-white rounded-[20px] shadow-soft p-8 flex flex-col justify-center border border-black/5">
          <div className="font-mono text-5xl font-bold text-leaf-green mb-1">
            <AnimatedNumber value={10} />K+
          </div>
          <div className="font-inter text-[13px] text-muted-sage">Patients healed</div>
        </motion.div>

        {/* Cell 4 (1-col) */}
        <motion.div custom={3} variants={statsVariants} className="bg-white rounded-[20px] shadow-soft p-8 flex flex-col justify-center border border-black/5">
          <div className="font-mono text-5xl font-bold text-warm-amber flex items-baseline gap-1 mb-1">
            <AnimatedNumber value={98} />%
            <span className="text-2xl">⭐</span>
          </div>
          <div className="font-inter text-[13px] text-muted-sage">Patients satisfied</div>
        </motion.div>

        {/* Cell 5 (1-col) */}
        <MotionLink href="/book" custom={4} variants={statsVariants} className="bg-white rounded-[20px] shadow-soft p-8 flex items-center justify-between border border-black/5 group hover:border-leaf-green/30 transition-colors">
          <div className="flex items-center gap-3">
            <div className="relative flex h-3 w-3">
              <span className="animate-[ping_1.5s_infinite] absolute inline-flex h-full w-full rounded-full bg-leaf-green opacity-40"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-leaf-green"></span>
            </div>
            <span className="font-jakarta text-[14px] font-semibold text-off-black">Slots available today</span>
          </div>
          <span className="text-leaf-green transform transition-transform group-hover:translate-x-1">→</span>
        </MotionLink>

        {/* Cell 6 (3-col span) */}
        <motion.div custom={5} variants={statsVariants} className="md:col-span-3 bg-white rounded-[20px] shadow-soft p-6 px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-black/5">
          <div className="flex items-center gap-3 w-full">
            <div className="flex text-warm-amber text-sm shrink-0">⭐⭐⭐⭐⭐</div>
            <div className="relative w-full h-[24px] overflow-hidden ml-2">
              <div className="absolute inset-0 flex items-center">
                <p className="font-inter text-[14px] italic text-off-black/80 truncate pr-4">
                  &quot;I had eczema for 8 years. After 4 months, my skin completely cleared.&quot;
                </p>
              </div>
            </div>
          </div>
          <Link href="/stories" className="shrink-0 font-jakarta text-[14px] font-medium text-leaf-green hover:text-leaf-green/80 transition-colors">
            Read all stories →
          </Link>
        </motion.div>

      </motion.div>
    </section>
  );
}
