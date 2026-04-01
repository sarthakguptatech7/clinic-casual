"use client";
import React from "react";
import Link from "next/link";
import MagneticButton from "../ui/MagneticButton";

export default function CTASection() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 mb-32 flex justify-center">
      <div className="w-full max-w-[600px] bg-white rounded-[20px] shadow-strong border-l-8 border-leaf-green flex flex-col items-center text-center p-10 py-12">
        <h2 className="font-jakarta text-[32px] font-bold text-off-black mb-3">
          Ready to feel better?
        </h2>
        <p className="font-inter text-[15px] text-off-black/80 max-w-sm mb-8 leading-relaxed">
          Book your consultation with Dr. Bhadauria. Slots go fast.
        </p>

        <MagneticButton power={0.15} className="w-full flex justify-center">
          <Link href="/book" className="flex items-center justify-center w-full max-w-[320px] h-[52px] bg-leaf-green text-white rounded-[12px] font-bold text-[16px] shadow-btn hover:shadow-glow hover:bg-leaf-green/90 transition-all active:scale-95 leading-none group">
            Book Now 📅
          </Link>
        </MagneticButton>

        <Link href="https://wa.me/919876543210" target="_blank" className="mt-5 font-inter text-[14px] text-off-black/60 hover:text-leaf-green transition-colors flex items-center gap-1.5 group">
          <span className="text-[16px]">💬</span> WhatsApp us instead
          <span className="transform transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </section>
  );
}
