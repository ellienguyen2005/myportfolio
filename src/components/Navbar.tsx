"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Compass } from "lucide-react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    // Hide when scrolling down, show when scrolling up
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Journey", href: "#journey" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-150%", opacity: 0 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 flex items-center justify-center`}
    >
      {/* The Floating Island */}
      <div 
        className={`flex items-center justify-between gap-6 md:gap-12 px-6 py-3 md:px-8 md:py-4 rounded-full transition-all duration-500 border ${
          isScrolled 
            ? "bg-navy-blue/80 backdrop-blur-lg border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.3)]" 
            : "bg-navy-blue/30 backdrop-blur-sm border-white/5 shadow-lg"
        }`}
      >
        <a href="#home" className="flex items-center gap-2 group">
          <Compass size={20} className="text-social-pink group-hover:rotate-180 transition-transform duration-700" />
          <span className="text-sm md:text-base font-serif font-bold text-pristine-white tracking-widest">
            LISA<span className="text-social-pink ml-1">BINH</span>
          </span>
        </a>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-sans font-medium text-pristine-white/80 hover:text-social-pink transition-colors uppercase tracking-widest relative group"
            >
              {link.name}
              <span className="absolute -bottom-1.5 left-1/2 w-0 h-0.5 bg-social-pink -translate-x-1/2 transition-all duration-300 group-hover:w-full rounded-full opacity-0 group-hover:opacity-100"></span>
            </a>
          ))}
        </div>

        {/* Mobile Links */}
        <div className="md:hidden flex items-center gap-3">
           {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] font-sans font-medium text-pristine-white/80 hover:text-social-pink transition-colors uppercase"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
