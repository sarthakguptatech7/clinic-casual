"use client";
import React, { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";

export default function QuickInfo() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    setTimeout(() => {
      setIsOpen(hour >= 10 && hour < 20 && hour !== 14 && hour !== 15 && hour !== 16); // Rough example of open hours
    }, 0);
  }, []);

  return (
    <section className="w-full max-w-5xl mx-auto px-6 mb-12">
      <div className="w-full bg-soft-green rounded-[20px] p-6 text-off-black flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        {/* Column 1: Address */}
        <div className="flex items-start gap-3 flex-1">
          <span className="text-xl mt-0.5">📍</span>
          <div className="flex flex-col">
            <span className="font-jakarta text-[15px] font-bold">Vikrant Homoeo Clinic</span>
            <span className="font-inter text-[14px] opacity-80 mt-0.5 leading-snug">
              300m from Charkhamba,<br/>SH-29 towards Garrah Fatak
            </span>
          </div>
        </div>

        {/* Column 2: Hours */}
        <div className="flex items-start gap-3 flex-1 border-y md:border-y-0 md:border-x border-black/5 py-4 md:py-0 md:px-6">
          <span className="text-xl mt-0.5">🕐</span>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-jakarta text-[15px] font-bold">Today&apos;s Hours</span>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-pill bg-white/60">
                <span className={`w-2 h-2 rounded-full ${isOpen ? "bg-leaf-green" : "bg-red-500"}`} />
                <span className="font-inter text-[11px] font-semibold">{isOpen ? "Open" : "Closed"}</span>
              </div>
            </div>
            <span className="font-inter text-[14px] opacity-80 mt-1 leading-snug">
              10:00 AM — 2:00 PM<br/>5:00 PM — 8:00 PM
            </span>
          </div>
        </div>

        {/* Column 3: Contact */}
        <div className="flex items-start gap-3 flex-1 md:pl-6">
          <span className="text-xl mt-0.5">📞</span>
          <div className="flex flex-col gap-2 w-full">
            <a href="tel:+919876543210" className="font-jakarta text-[18px] font-bold hover:text-leaf-green transition-colors">
              +91 98765 43210
            </a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 h-8 px-3 bg-white text-off-black font-medium text-[13px] rounded-pill border border-black/5 shadow-btn hover:shadow-soft transition-all w-fit">
              <MessageCircle size={14} className="text-leaf-green fill-current" /> WhatsApp us
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
