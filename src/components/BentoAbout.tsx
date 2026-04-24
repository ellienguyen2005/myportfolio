/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
import { MapPin, Stethoscope, Video, HeartPulse } from "lucide-react";
import { useState } from "react";

export default function BentoAbout() {
  const [isHoveringMap, setIsHoveringMap] = useState(false);

  return (
    <section id="about" className="w-full min-h-screen bg-pearl py-24 px-4 md:px-12 lg:px-24 flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-blue mb-4">
            A Dual Reality
          </h2>
          <p className="text-lg text-navy-blue/70 max-w-2xl font-sans">
            Blending the precision of clinical healthcare with the boundlessness of global storytelling.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          
          {/* Box 1: The Professional */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1 md:row-span-2 bg-navy-blue rounded-3xl p-8 text-pristine-white flex flex-col justify-between overflow-hidden relative group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Stethoscope size={120} />
            </div>
            <div className="relative z-10">
              <div className="bg-pristine-white/10 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                <HeartPulse className="text-social-pink" size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2">The Professional</h3>
              <p className="text-pristine-white/80 text-sm leading-relaxed mb-6 font-sans">
                Pharmacy Student at University of Toledo Medical Center. Passionate about research, currently studying mouse-drug behavior with upcoming plans for cancer research.
              </p>
            </div>
            
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-3 text-sm bg-white/5 p-3 rounded-xl border border-white/10">
                <div className="w-2 h-2 rounded-full bg-social-pink"></div>
                <span>Pharm.D. Candidate (UTMC)</span>
              </div>
              <div className="flex items-center gap-3 text-sm bg-white/5 p-3 rounded-xl border border-white/10">
                <div className="w-2 h-2 rounded-full bg-social-pink"></div>
                <span>Research: Mouse-drug behavior</span>
              </div>
            </div>
          </motion.div>

          {/* Box 2: The Creator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 md:row-span-1 bg-pristine-white rounded-3xl p-0 overflow-hidden relative shadow-lg ring-1 ring-navy-blue/5 flex"
          >
            <div className="w-full md:w-1/2 p-8 flex flex-col justify-center z-10 bg-gradient-to-r from-pristine-white via-pristine-white to-pristine-white/80 md:to-transparent">
              <div className="bg-social-pink/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Video className="text-social-pink" size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-navy-blue mb-2">The Creator</h3>
              <p className="text-navy-blue/70 text-sm font-sans">
                Crafting kinetic, cinematic narratives. 
                From Premiere Pro timelines to color-graded travelogues.
              </p>
            </div>
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
               {/* Placeholder for editing timeline picture */}
               <img 
                 src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop" 
                 alt="Editing workspace" 
                 className="w-full h-full object-cover opacity-30 md:opacity-100 object-right"
               />
               <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-pristine-white via-transparent to-transparent w-2/3"></div>
            </div>
          </motion.div>

          {/* Box 3: The Traveler */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            onMouseEnter={() => setIsHoveringMap(true)}
            onMouseLeave={() => setIsHoveringMap(false)}
            className="md:col-span-2 md:row-span-1 bg-[#e2e8f0] rounded-3xl p-8 overflow-hidden relative shadow-inner cursor-pointer"
          >
            {/* Minimalist Map Background representation */}
            <div className="absolute inset-0 opacity-40">
               <svg viewBox="0 0 1000 500" className="w-full h-full object-cover">
                 <path d="M100,200 Q300,100 500,250 T900,150" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" className="text-navy-blue/50"/>
                 {/* Glowing Map Pins */}
                 <circle cx="100" cy="200" r="10" className="fill-social-pink animate-pulse" />
                 <circle cx="500" cy="250" r="10" className="fill-social-pink animate-pulse" />
                 <circle cx="900" cy="150" r="10" className="fill-social-pink animate-pulse" />
               </svg>
            </div>

            <div className="relative z-20 flex justify-between items-start h-full">
              <div>
                <h3 className="text-2xl font-serif font-bold text-navy-blue mb-2">The Traveler</h3>
                <p className="text-navy-blue/70 text-sm font-sans flex items-center gap-2">
                  <MapPin size={16} className="text-social-pink"/> 15+ Countries Explored
                </p>
              </div>
              <div className="bg-pristine-white/90 backdrop-blur text-xs font-semibold px-4 py-2 rounded-full text-navy-blue shadow-sm">
                Hover to View
              </div>
            </div>

            {/* Polaroid Fan Out Effect */}
            <div className="absolute -bottom-8 md:-bottom-24 left-1/2 w-32 h-40 md:w-48 md:h-56 -translate-x-1/2 z-10 pointer-events-none">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    rotate: isHoveringMap ? (i - 1) * 15 : 0,
                    x: isHoveringMap ? (i - 1) * 60 : 0,
                    y: isHoveringMap ? -40 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="absolute inset-0 bg-white p-2 pb-8 md:pb-12 shadow-2xl rounded-sm border border-black/10"
                  style={{ transformOrigin: "bottom center", zIndex: i }}
                >
                  <img 
                    src={`https://images.unsplash.com/photo-${[
                      '1476514525535-07fb3b4ae5f1', 
                      '1469854523086-cc02fe5d8800', 
                      '1501504905252-473c47e087f8'
                    ][i]}?q=80&w=400&auto=format&fit=crop`}
                    className="w-full h-full object-cover bg-gray-100"
                    alt="Travel memory"
                  />
                </motion.div>
              ))}
            </div>
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}
