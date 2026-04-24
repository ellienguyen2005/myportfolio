"use client";

import { motion } from "framer-motion";
import { Play, Plus } from "lucide-react";
import { useState } from "react";

export default function ProjectFooter() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <section id="contact" className="w-full bg-navy-blue text-pristine-white pt-32 pb-16 px-4 md:px-12 lg:px-24 relative overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-social-pink/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Spotlight Premiere Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-40 items-center">
          
          {/* Editorial Write-up */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-social-pink/30 bg-social-pink/10 text-social-pink text-xs font-bold tracking-widest uppercase mb-8">
              <span className="w-2 h-2 rounded-full bg-social-pink animate-pulse" />
              Latest Premiere
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
              A Week in <br/><span className="italic font-light text-social-pink">Kyoto</span>
            </h2>
            
            <div className="space-y-6 text-pristine-white/70 font-sans text-lg">
              <p>
                A kinetic, high-energy travelogue capturing the contrast between ancient temples and neon-lit nights. 
              </p>
              <p>
                Shot on Sony FX3. Edited in Premiere Pro featuring speed-ramping, hyper-lapses, and custom sound design to immerse the viewer entirely in the Japanese metropolis.
              </p>
            </div>

            <div className="mt-10 flex gap-4">
               <div className="flex flex-col">
                 <span className="text-xs text-pristine-white/50 uppercase tracking-widest font-mono mb-1">Destination</span>
                 <span className="font-semibold text-sm">Kyoto, Japan</span>
               </div>
               <div className="w-px h-8 bg-pristine-white/20 mx-4" />
               <div className="flex flex-col">
                 <span className="text-xs text-pristine-white/50 uppercase tracking-widest font-mono mb-1">Vibe</span>
                 <span className="font-semibold text-sm">Cinematic, Fast-paced</span>
               </div>
            </div>
          </motion.div>

          {/* Video Player */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 order-1 lg:order-2 relative"
          >
             <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 group cursor-pointer" onClick={() => setIsPlaying(!isPlaying)}>
               <video 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                 poster="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop"
                 autoPlay={isPlaying}
                 controls={isPlaying}
                 playsInline
               >
                 <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" type="video/mp4" />
               </video>

               {!isPlaying && (
                 <div className="absolute inset-0 flex items-center justify-center bg-navy-blue/40 transition-colors group-hover:bg-navy-blue/20">
                   <div className="w-20 h-20 rounded-full bg-social-pink/90 flex items-center justify-center text-white shadow-[0_0_30px_rgba(255,42,95,0.6)] transform group-hover:scale-110 transition-transform">
                     <Play fill="currentColor" size={32} className="translate-x-1" />
                   </div>
                 </div>
               )}
             </div>
             
             {/* Decorative frames */}
             <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-social-pink/50 rounded-tr-xl" />
             <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-social-pink/50 rounded-bl-xl" />
          </motion.div>

        </div>

        {/* Footer & CTA */}
        <div className="border-t border-pristine-white/10 pt-20 pb-10 flex flex-col items-center justify-center text-center">
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold mb-24 tracking-tight"
          >
            Let&apos;s Create Together <br/> 
            <span className="italic font-light text-pristine-white/60">or</span> Talk Pharma.
          </motion.h2>

          <div className="flex flex-col items-center mb-20">
            <div className="relative flex items-center justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsContactOpen(!isContactOpen)}
                className={`group flex items-center justify-center w-20 h-20 rounded-full transition-all relative z-20 ${
                  isContactOpen 
                    ? "bg-social-pink text-white shadow-[0_0_30px_rgba(255,42,95,0.6)]" 
                    : "bg-pristine-white text-navy-blue hover:bg-social-pink hover:text-white shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,42,95,0.6)]"
                }`}
              >
                <motion.div
                  animate={{ rotate: isContactOpen ? 135 : 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <Plus size={32} />
                </motion.div>
              </motion.button>

              {/* Expanding Social Media Circle Effect */}
              {[
                { 
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2.5 7.1C2.5 7.1 2.5 7.1 2.5 7.1C2.5 5.5 3.8 4.2 5.4 4.2H18.6C20.2 4.2 21.5 5.5 21.5 7.1C21.5 7.1 21.5 7.1 21.5 7.1C21.6 8.5 21.7 10.3 21.7 12C21.7 13.7 21.6 15.5 21.5 16.9C21.5 16.9 21.5 16.9 21.5 16.9C21.5 18.5 20.2 19.8 18.6 19.8H5.4C3.8 19.8 2.5 18.5 2.5 16.9C2.5 16.9 2.5 16.9 2.5 16.9C2.4 15.5 2.3 13.7 2.3 12C2.3 10.3 2.4 8.5 2.5 7.1Z" />
                      <path d="M9.7 15.5L15.5 12L9.7 8.5V15.5Z" />
                    </svg>
                  ),
                  angle: -60, href: "#", name: "YouTube" 
                },
                { 
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                  angle: 0, href: "#", name: "Instagram" 
                },
                { 
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                    </svg>
                  ),
                  angle: 60, href: "https://www.tiktok.com/@lisabinh_ellie", name: "TikTok" 
                },
              ].map((social, i) => {
                const radius = 100; // distance from center
                // Convert angle to radians for positioning (0 is straight up, so subtract 90)
                const angleInRads = (social.angle - 90) * (Math.PI / 180);
                const x = isContactOpen ? Math.cos(angleInRads) * radius : 0;
                const y = isContactOpen ? Math.sin(angleInRads) * radius : 0;
                
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      opacity: isContactOpen ? 1 : 0, 
                      scale: isContactOpen ? 1 : 0,
                      x, 
                      y 
                    }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 260, 
                      damping: 20, 
                      delay: isContactOpen ? i * 0.05 : 0 
                    }}
                    className="absolute top-1/2 left-1/2 -mt-7 -ml-7 w-14 h-14 bg-white/10 hover:bg-social-pink backdrop-blur-md rounded-full flex items-center justify-center text-pristine-white hover:text-white border border-white/20 transition-colors shadow-lg z-10"
                  >
                    {social.icon}
                  </motion.a>
                );
              })}
            </div>
            
            <motion.p 
              animate={{ opacity: isContactOpen ? 0.5 : 1 }}
              className="mt-6 text-xs font-mono tracking-widest text-pristine-white/70 uppercase"
            >
              {isContactOpen ? "Close" : "Get In Touch"}
            </motion.p>
          </div>

          <div className="mt-16 text-sm text-pristine-white/40 font-mono">
            &copy; {new Date().getFullYear()} Lisa Binh. All rights reserved.
          </div>
        </div>

      </div>
    </section>
  );
}
