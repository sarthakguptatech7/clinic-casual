"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    // Appear after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseEnter = () => {
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 900); // typing stops after 900ms
  };

  const handleMouseLeave = () => {
    setIsTyping(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0.7, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 25,
            mass: 1,
            // 8s bounce loop
            y: {
              duration: 0.6,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              repeatDelay: 8
            }
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="fixed bottom-6 right-6 z-[90] flex items-center h-11 bg-leaf-green text-white rounded-full px-4 shadow-strong transition-colors hover:bg-leaf-green/90 group overflow-hidden"
        >
          {/* Typing indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div 
                initial={{ width: 0, opacity: 0, marginRight: 0 }}
                animate={{ width: "auto", opacity: 1, marginRight: 8 }}
                exit={{ width: 0, opacity: 0, marginRight: 0 }}
                className="flex items-center gap-[3px]"
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    className="w-1 h-1 bg-white rounded-full bg-opacity-80"
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <MessageCircle size={20} className="shrink-0" fill="currentColor" />
          
          <motion.span 
            // Shrinks to icon only on mobile after appearance, but standard tailwind breakpoint can handle it initially, 
            // though framer motion needs to deal with the width if we want it smooth. 
            // Let's use simple CSS for mobile collapse.
            className="hidden sm:inline-block ml-2 font-medium text-[15px] whitespace-nowrap"
          >
            Chat with us
          </motion.span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
