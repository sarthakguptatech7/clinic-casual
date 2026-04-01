"use client";
import React from "react";
import Link from "next/link";

export default function AboutDoctorCard() {
  return (
    <section className="w-full max-w-5xl px-6 mx-auto mb-24">
      <div className="relative w-full bg-white rounded-[20px] shadow-soft flex flex-col md:flex-row border border-black/5 group overflow-hidden">
        {/* Breathing green border on hover */}
        <div className="absolute top-0 bottom-0 left-0 w-1 bg-transparent group-hover:bg-leaf-green/10 transition-all duration-300 ease-in-out z-0 group-hover:w-full" />
        
        <div className="relative z-10 w-full md:w-1/2 p-8 md:p-10 flex flex-col gap-6 md:border-r border-black/5">
          <div className="flex items-center gap-5">
            <div className="relative w-20 h-20 rounded-full bg-soft-green flex shrink-0 items-center justify-center text-3xl font-bold text-leaf-green shadow-sm">
              DB
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-leaf-green rounded-full flex items-center justify-center border-2 border-white">
                <span className="text-[10px] text-white">✓</span>
              </div>
            </div>
            <div className="flex flex-col">
              <h3 className="font-jakarta text-[22px] font-bold text-off-black leading-tight">Dr. Bhadauria</h3>
              <p className="font-inter text-[14px] text-muted-sage leading-snug mt-0.5">Homoeopathic Physician<br/>Shahjahanpur</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-3 py-1.5 bg-[#F7F8F6] rounded-pill font-inter text-[13px] text-off-black">25 yrs 🎓</span>
            <span className="inline-flex items-center px-3 py-1.5 bg-[#F7F8F6] rounded-pill font-inter text-[13px] text-off-black">10K+ patients 🤝</span>
            <span className="inline-flex items-center px-3 py-1.5 bg-[#F7F8F6] rounded-pill font-inter text-[13px] text-off-black">BHMS qualified ✅</span>
          </div>
        </div>
        
        <div className="relative z-10 w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center bg-white/50 backdrop-blur-sm">
          <p className="font-inter text-[15px] text-off-black/80 leading-[1.8] mb-5">
            Dr. Bhadauria isn&apos;t your average doctor. He spends the first consultation just listening — understanding not just your symptoms, but your life. Because in homoeopathy, the remedy is as unique as the person taking it.
          </p>
          <Link href="/about" className="group/link flex items-center gap-2 font-jakarta text-[14px] font-medium text-leaf-green transition-colors w-fit">
            <span>Learn more about Dr. Bhadauria</span>
            <span className="transform transition-transform duration-150 group-hover/link:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
