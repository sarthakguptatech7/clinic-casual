import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import AskDrAI from "@/components/ui/AskDrAI";

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: "--font-jakarta"
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const mono = DM_Mono({ 
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Vikrant Homoeo Clinic",
  description: "Feel better. Actually.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} ${inter.variable} ${mono.variable} font-inter custom-scrollbar antialiased bg-background-white text-off-black transition-colors duration-300`}>
        <CustomCursor />
        <SmoothScrolling>
          <Navbar />
          <main className="min-h-screen pt-24">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
          <AskDrAI />
        </SmoothScrolling>
      </body>
    </html>
  );
}
