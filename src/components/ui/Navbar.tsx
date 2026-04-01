"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  const links = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "About", path: "/about", icon: "👨‍⚕️" },
    { name: "Treatments", path: "/treatments", icon: "🌿" },
    { name: "Stories", path: "/stories", icon: "⭐" },
    { name: "Learn", path: "/learn", icon: "📚" },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning ☀️";
    if (hour < 18) return "Good afternoon 🌤️";
    return "Good evening 🌙";
  };

  return (
    <>
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl flex justify-center pointer-events-none">
        <motion.nav 
          initial={{ padding: "10px 20px" }}
          animate={{ 
            padding: scrolled ? "8px 16px" : "10px 20px",
            boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.12)" : "0 4px 24px rgba(0,0,0,0.06)",
            backdropFilter: scrolled ? "blur(24px)" : "blur(16px)"
          }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-between bg-white/75 border border-black/5 rounded-full w-full pointer-events-auto"
        >
          {/* Logo & Greeting Tooltip */}
          <div className="group relative flex items-center shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-lg">🌿</span>
              <span className="font-jakarta font-semibold text-[15px] tracking-tight text-off-black">Vikrant Clinic</span>
            </Link>
            
            {/* Tooltip */}
            <div className="absolute top-10 left-0 opacity-0 group-hover:opacity-100 transition-[opacity,transform] duration-150 transform group-hover:translate-y-0 translate-y-2 pointer-events-none bg-off-black text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap">
              {getGreeting()}
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link key={link.path} href={link.path} className="relative group flex flex-col items-center">
                  <span className={`text-[15px] font-medium transition-colors duration-150 ${isActive ? 'text-leaf-green' : 'text-off-black group-hover:text-leaf-green'}`}>
                    {link.name}
                  </span>
                  {/* Dot */}
                  <motion.div 
                    initial={false}
                    animate={{ scale: isActive ? 1 : 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="absolute -bottom-[6px] w-1 h-1 rounded-full bg-leaf-green"
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop Book CTA & Mobile Hamburger */}
          <div className="flex items-center shrink-0">
            <div className="hidden md:block">
              <MagneticButton power={0.3}>
                <Link href="/book" className="flex items-center justify-center h-9 px-5 bg-leaf-green text-white rounded-full font-medium text-[15px] transition-all hover:brightness-110 active:scale-95 shadow-btn hover:shadow-glow">
                  Book Now
                </Link>
              </MagneticButton>
            </div>
            <button 
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 active:scale-95 transition-all"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={20} className="text-off-black" />
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Bottom Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 z-[60] backdrop-blur-sm md:hidden"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              drag="y"
              dragConstraints={{ top: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, info) => {
                if (info.offset.y > window.innerHeight * 0.4 || info.velocity.y > 500) {
                  setMobileMenuOpen(false);
                }
              }}
              className="fixed bottom-0 left-0 w-full bg-white rounded-t-[20px] z-[70] flex flex-col px-6 pb-12 pt-4 md:hidden"
            >
              <div className="w-full flex justify-center pb-6">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-12 h-1.5 rounded-full bg-black/10"
                />
              </div>

              <div className="flex flex-col gap-6">
                {[...links, { name: "Book", path: "/book", icon: "📅" }].map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                  >
                    <Link 
                      href={link.path} 
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-4 text-[22px] font-jakarta font-semibold text-off-black"
                    >
                      <span className="text-2xl">{link.icon}</span>
                      <span>{link.name}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
