import Link from "next/link";
import { Instagram, Facebook, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-20 pt-16 pb-8 overflow-hidden bg-cool-grey">
      {/* 60s breathing gradient loop via Tailwind arbitrary keyframes (in globals.css ideally, or inline styles below) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-50 z-0"
        style={{
          background: "linear-gradient(120deg, var(--cool-grey), var(--soft-green), var(--cool-grey))",
          backgroundSize: "200% 200%",
          animation: "gradientBreathe 60s ease infinite",
        }}
      />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="font-jakarta text-xl font-bold flex items-center gap-2">
                🌿 Vikrant Clinic
              </h3>
              <p className="text-sm text-off-black/80 mt-1 max-w-[240px]">
                Healing Shahjahanpur naturally since 1999.
              </p>
            </div>
            <div className="flex gap-2 mt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:shadow-glow hover:text-leaf-green transition-all text-off-black border border-black/5">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:shadow-glow hover:text-leaf-green transition-all text-off-black border border-black/5">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:shadow-glow hover:text-leaf-green transition-all text-off-black border border-black/5">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-3">
            <h4 className="font-jakarta font-semibold mb-1">Quick Links</h4>
            <Link href="/about" className="text-sm text-off-black/80 hover:text-leaf-green w-fit transition-colors">About Dr. Bhadauria</Link>
            <Link href="/treatments" className="text-sm text-off-black/80 hover:text-leaf-green w-fit transition-colors">Treatments</Link>
            <Link href="/book" className="text-sm text-off-black/80 hover:text-leaf-green w-fit transition-colors">Book a Consultation</Link>
            <Link href="/learn" className="text-sm text-off-black/80 hover:text-leaf-green w-fit transition-colors">Learn Homoeopathy</Link>
            <Link href="/contact" className="text-sm text-off-black/80 hover:text-leaf-green w-fit transition-colors">Contact</Link>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-3">
            <h4 className="font-jakarta font-semibold mb-1">Visit Us</h4>
            <div className="text-sm text-off-black/80 flex flex-col gap-1">
              <span>📍 300m from Charkhamba</span>
              <span>on SH-29 towards Garrah Fatak</span>
              <span>Shahjahanpur, UP</span>
            </div>
            <div className="text-sm text-off-black/80 flex gap-2 mt-2">
              <span className="w-fit">📞 <a href="tel:+919876543210" className="hover:text-leaf-green hover:underline">+91 98765 43210</a></span>
            </div>
            <div className="text-sm text-off-black/80 mt-1">
              <span>🕐 Mon-Sat: 10AM - 2PM, 5PM - 8PM</span>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-black/5 pt-8 flex justify-center">
          <p className="text-xs text-muted-sage text-center">
            © {new Date().getFullYear()} Vikrant Homoeo Clinic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
