import React from "react";
import { Lightbulb, CheckCircle, TrendingUp } from "lucide-react";

export default function WhatWeOffer() {
  const offersList = [
    {
      id: "innovation",
      title: "Innovation",
      icon: <Lightbulb className="w-8 h-8 text-[#0B4CF5] drop-shadow-[0_0_8px_rgba(11,76,245,0.4)]" />,
      text: "We build modern and creative solutions for your business."
    },
    {
      id: "quality",
      title: "Quality",
      icon: <CheckCircle className="w-8 h-8 text-[#0B4CF5] drop-shadow-[0_0_8px_rgba(11,76,245,0.4)]" />,
      text: "We ensure top-notch quality in every project we deliver."
    },
    {
      id: "growth",
      title: "Growth",
      icon: <TrendingUp className="w-8 h-8 text-[#0B4CF5] drop-shadow-[0_0_8px_rgba(11,76,245,0.4)]" />,
      text: "Helping your business scale and grow with technology."
    }
  ];

  return (
    <section className="py-24 bg-slate-950 text-slate-300 border-b border-slate-900 transition-colors duration-300 relative overflow-hidden">
      {/* Subtle background dynamic glow grids matching DocTypeSolutions visual standards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-75 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10 text-center">
        
        {/* Animated Segment Header */}
        <div className="max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            What We Offer
          </h2>
          <p className="text-sm text-slate-400 font-medium">
            Simple, powerful and effective solutions
          </p>
        </div>

        {/* 3-Column Glassmorphic Services Grid card overlay */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {offersList.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-10 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/50 hover:bg-slate-900/60 hover:shadow-2xl hover:shadow-blue-500/10 group cursor-default"
            >
              {/* Animated Floating Icon Wrapper */}
              <div className="mb-6 p-4 bg-slate-950 rounded-2xl border border-slate-800/80 group-hover:scale-110 group-hover:bg-blue-950/20 group-hover:border-blue-500/30 transition-all duration-300">
                {item.icon}
              </div>

              {/* Offer Heading */}
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                {item.title}
              </h3>

              {/* Offer Text description */}
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
