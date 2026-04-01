"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isPointer, setIsPointer] = useState(false);
  const [isText, setIsText] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  
  useEffect(() => {
    // Determine initially if desktop
    if (window.matchMedia("(pointer: coarse)").matches) return;
    
    document.body.style.cursor = "none";
    setTimeout(() => setIsVisible(true), 0);

    const updateMousePos = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      
      const target = e.target as HTMLElement;
      const isClickable = !!target.closest('a, button, [role="button"], input[type="submit"], input[type="button"], input[type="radio"], input[type="checkbox"], select, label');
      const isTextInput = !!target.closest('input:not([type="submit"]):not([type="button"]):not([type="radio"]):not([type="checkbox"]), textarea');
      
      const computedCursor = window.getComputedStyle(target).cursor;
      const isTextNode = computedCursor === 'text' || 
                         ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN'].includes(target.tagName);
                         
      if (isClickable) {
        setIsPointer(true);
        setIsText(false);
      } else if (isTextInput || (isTextNode && !isClickable)) {
        setIsText(true);
        setIsPointer(false);
      } else {
        setIsPointer(false);
        setIsText(false);
      }
    };

    window.addEventListener("mousemove", updateMousePos);
    
    let animationFrameId: number;
    // 120ms lag lerp approximate
    const render = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.2;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.2;
      
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("mousemove", updateMousePos);
      cancelAnimationFrame(animationFrameId);
      document.body.style.cursor = "auto";
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      ref={cursorRef} 
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center transition-[width,height,background-color,border-radius] duration-150 ease-out"
      style={{
        width: isPointer ? "36px" : isText ? "2px" : "10px",
        height: isPointer ? "36px" : isText ? "20px" : "10px",
        backgroundColor: isPointer ? "transparent" : "var(--leaf-green)",
        border: isPointer ? "2px solid var(--leaf-green)" : "none",
        borderRadius: isText ? "1px" : "50%",
      }}
    />
  );
}
