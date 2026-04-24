"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Compass, Play, X } from "lucide-react";
import { useState } from "react";

export default function Hero() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-navy-blue flex items-center justify-center">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          className="w-full h-full object-cover opacity-60"
          autoPlay
          muted
          loop
          playsInline
        >
          {/* Placeholder cinematic video */}
          <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-navy-blue/30 mix-blend-multiply" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-serif font-bold text-pristine-white mb-6 tracking-tight"
        >
          Formulating Health. <br className="hidden md:block" /> Exploring the World.
        </motion.h1>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsVideoModalOpen(true)}
          className="group flex items-center gap-3 bg-social-pink/90 hover:bg-social-pink text-white px-8 py-4 rounded-full font-semibold tracking-wide transition-all shadow-[0_0_20px_rgba(255,42,95,0.4)] hover:shadow-[0_0_30px_rgba(255,42,95,0.6)] cursor-pointer"
        >
          <Play fill="currentColor" size={20} className="group-hover:translate-x-1 transition-transform" />
          Watch My Journey
        </motion.button>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-pristine-white/80 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <Compass size={32} className="text-social-pink" />
        </motion.div>
        <span className="text-sm font-medium tracking-widest uppercase text-xs">Scroll</span>
      </motion.div>

      {/* Fullscreen Video Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-blue/95 backdrop-blur-md p-4"
          >
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-8 right-8 text-pristine-white hover:text-social-pink transition-colors z-50 p-2 cursor-pointer"
            >
              <X size={40} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl relative ring-1 ring-white/10"
            >
              <video
                className="w-full h-full object-cover"
                autoPlay
                controls
                playsInline
              >
                <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" type="video/mp4" />
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
