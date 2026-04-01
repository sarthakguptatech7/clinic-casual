"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import MagneticButton from "@/components/ui/MagneticButton";
import Link from "next/link";

export default function BookPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", issues: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Fire confetti from the bottom center
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#4CAF72', '#E8F5EC', '#F5A623', '#1C1C1E']
      });
    }, 1200);
  };

  return (
    <div className="flex flex-col w-full px-6 max-w-4xl mx-auto pb-32">
      
      {/* Hero */}
      <section className="mt-16 mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 bg-soft-green text-leaf-green font-jakarta text-xs font-bold rounded-pill mb-4 border border-leaf-green/20">
            APPOINTMENTS
          </span>
          <h1 className="font-jakarta text-[40px] md:text-[52px] font-bold text-off-black leading-tight mb-4">
            Let&apos;s get you feeling better.
          </h1>
          <p className="font-inter text-[18px] text-off-black/70 max-w-lg mx-auto mb-8">
            Tell us a bit about yourself and we&apos;ll reach out shortly to confirm a time that works for you.
          </p>

          <Link href="https://wa.me/919876543210" target="_blank" className="font-inter text-[15px] text-off-black/70 hover:text-leaf-green transition-colors inline-flex items-center gap-1.5 group">
            <span className="text-[18px]">💬</span> Mentioning it on WhatsApp instead?
            <span className="transform transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </section>

      {/* Form Container */}
      <section className="w-full max-w-2xl mx-auto relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="w-full bg-white/60 backdrop-blur-xl rounded-[32px] shadow-strong border border-black/5 p-8 md:p-12 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-jakarta text-[14px] font-bold text-off-black ml-1">Full Name</label>
                  <input 
                    id="name"
                    type="text" 
                    required
                    placeholder="Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-background-white border border-black/5 rounded-[16px] px-5 py-4 font-inter text-[15px] text-off-black focus:outline-none focus:ring-2 focus:ring-leaf-green/30 focus:border-leaf-green transition-all placeholder:text-off-black/30"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="font-jakarta text-[14px] font-bold text-off-black ml-1">Phone Number</label>
                  <input 
                    id="phone"
                    type="tel" 
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-background-white border border-black/5 rounded-[16px] px-5 py-4 font-inter text-[15px] text-off-black focus:outline-none focus:ring-2 focus:ring-leaf-green/30 focus:border-leaf-green transition-all placeholder:text-off-black/30"
                  />
                </div>

                <div className="flex flex-col gap-2 mb-4">
                  <label htmlFor="issues" className="font-jakarta text-[14px] font-bold text-off-black ml-1">What&apos;s going on?</label>
                  <textarea 
                    id="issues"
                    rows={4}
                    placeholder="Briefly describe your symptoms or conditions..."
                    value={formData.issues}
                    onChange={(e) => setFormData({...formData, issues: e.target.value})}
                    className="w-full bg-background-white border border-black/5 rounded-[16px] px-5 py-4 font-inter text-[15px] text-off-black focus:outline-none focus:ring-2 focus:ring-leaf-green/30 focus:border-leaf-green transition-all placeholder:text-off-black/30 resize-none"
                  />
                </div>

                <MagneticButton power={0.1}>
                  <button 
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full h-[56px] flex items-center justify-center bg-leaf-green text-white rounded-[16px] font-jakarta text-[16px] font-bold shadow-btn hover:shadow-glow hover:brightness-105 transition-all active:scale-95 disabled:opacity-70 disabled:pointer-events-none"
                  >
                    {isSubmitting ? (
                      <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ repeat: Infinity, ease: "linear", duration: 1 }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                    ) : (
                      "Request Appointment"
                    )}
                  </button>
                </MagneticButton>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-20 h-20 bg-soft-green rounded-full flex items-center justify-center text-4xl mb-6 shadow-glow">
                  🎉
                </div>
                <h2 className="font-jakarta text-[32px] font-bold text-off-black mb-3">You&apos;re all set!</h2>
                <p className="font-inter text-[16px] text-off-black/70 max-w-sm mb-8">
                  We&apos;ve received your request. Our clinic staff will call you at <strong>{formData.phone}</strong> shortly to confirm your time slot.
                </p>
                <MagneticButton power={0.2}>
                  <Link 
                    href="/"
                    className="inline-flex items-center justify-center h-[48px] px-8 bg-background-white border border-black/5 text-off-black rounded-[12px] font-jakarta text-[14px] font-bold shadow-sm hover:shadow-soft hover:-translate-y-0.5 transition-all"
                  >
                    Back to Home
                  </Link>
                </MagneticButton>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

    </div>
  );
}
