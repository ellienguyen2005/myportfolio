"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Cross, Play, PlaneTakeoff, MapPin } from "lucide-react";

type Milestone = {
  id: number;
  year: string;
  type: "clinical" | "creator";
  title: string;
  description: string;
  location?: string;
};

const milestones: Milestone[] = [
  {
    id: 1,
    year: "Current",
    type: "clinical",
    title: "Pharm.D. Candidate",
    description: "Pharmacy student actively studying and training in medical sciences.",
    location: "University of Toledo Medical Center",
  },
  {
    id: 2,
    year: "Ongoing",
    type: "creator",
    title: "Barista at Frog Town",
    description: "One of my favorite jobs! Crafting drinks and connecting with people on campus.",
    location: "University of Toledo",
  },
  {
    id: 3,
    year: "Experience",
    type: "clinical",
    title: "Mouse-Drug Behavior Research",
    description: "Conducting hands-on research observing and analyzing drug effects on mice.",
    location: "UTMC Labs",
  },
  {
    id: 4,
    year: "Experience",
    type: "creator",
    title: "Kids Camp Counselor",
    description: "Mentoring and leading activities at the university recreational center.",
    location: "UT Rec Center",
  },
  {
    id: 5,
    year: "Upcoming",
    type: "clinical",
    title: "Cancer Research",
    description: "Planned upcoming research project focusing on oncology and cancer treatments.",
    location: "UTMC",
  },
  {
    id: 6,
    year: "Past",
    type: "creator",
    title: "Magazine Newspaper",
    description: "Gained valuable experience in writing, editing, and publishing.",
    location: "Editorial",
  },
];

export default function PassportTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="w-full bg-pristine-white py-32 px-4 relative overflow-hidden" ref={containerRef}>
      
      {/* Background Passport Stamps Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-32">
          {[...Array(8)].map((_, i) => (
             <div key={i} className="w-48 h-48 rounded-full border-4 border-navy-blue flex items-center justify-center rotate-[-15deg] transform scale-150">
               <span className="font-mono text-xl font-bold uppercase">ENTRY {i + 1}</span>
             </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-blue mb-4">
            The Journey
          </h2>
          <p className="text-lg text-navy-blue/70 max-w-2xl mx-auto font-sans flex items-center justify-center gap-2">
            <PlaneTakeoff size={20} className="text-social-pink" /> Flight Path & Clinical Milestones
          </p>
        </motion.div>

        <div className="relative">
          {/* Center Dotted Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 border-l-2 border-dashed border-navy-blue/20 -translate-x-1/2" />
          
          {/* Scroll Progress Line */}
          <motion.div 
            className="absolute left-[20px] md:left-1/2 top-0 w-1 bg-social-pink -translate-x-1/2 origin-top rounded-full shadow-[0_0_10px_rgba(255,42,95,0.8)]"
            style={{ height: lineHeight }}
          />

          <div className="space-y-24">
            {milestones.map((milestone) => {
              const isLeft = milestone.type === "clinical";

              return (
                <div key={milestone.id} className="relative flex items-center w-full group">
                  {/* Node icon on the timeline */}
                  <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-pristine-white border-4 border-pearl shadow-md z-20 flex items-center justify-center transition-all group-hover:scale-110 duration-300">
                    {milestone.type === "clinical" ? (
                      <Cross size={18} className="text-navy-blue" />
                    ) : (
                      <Play fill="currentColor" size={16} className="text-social-pink translate-x-0.5" />
                    )}
                  </div>

                  {/* Content Card container */}
                  <div className={`w-full flex ${isLeft ? 'md:justify-start' : 'md:justify-end'} pl-16 md:pl-0`}>
                    <motion.div 
                      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ type: "spring", stiffness: 100, damping: 20 }}
                      className={`md:w-5/12 ${isLeft ? 'md:pr-12 text-left md:text-right' : 'md:pl-12 text-left'}`}
                    >
                      <div className="glass bg-white/50 hover:bg-white/80 transition-colors p-6 rounded-2xl relative overflow-hidden group/card">
                        
                        {/* Hover glow effect */}
                        <div className="absolute -inset-10 bg-social-pink/10 opacity-0 group-hover/card:opacity-100 blur-2xl transition-opacity duration-500 rounded-full" />

                        <div className="relative z-10">
                          <span className={`font-mono font-bold tracking-widest text-sm mb-2 block ${milestone.type === "creator" ? "text-social-pink uppercase" : "text-navy-blue/60"}`}>
                            {milestone.type === "creator" ? `DEPARTURE: ${milestone.year}` : milestone.year}
                          </span>
                          <h3 className="text-2xl font-serif font-bold text-navy-blue mb-3">
                            {milestone.title}
                          </h3>
                          <p className="text-navy-blue/80 font-sans text-sm leading-relaxed mb-4">
                            {milestone.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs font-semibold text-navy-blue/50 uppercase tracking-wider">
                            <MapPin size={14} /> {milestone.location}
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
