/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhatWeOffer from "./components/WhatWeOffer";
import About from "./components/About";
import Founder from "./components/Founder";
import WhyChooseUs from "./components/WhyChooseUs";
import TechStack from "./components/TechStack";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 scroll-smooth overflow-x-hidden antialiased select-none selection:bg-blue-500/20 selection:text-blue-700">
      
      {/* Premium Sticky Navigation Header */}
      <Navbar />

      <main>
        {/* Cinematic Visual Hero Space */}
        <Hero />

        {/* Specialized Services Segment */}
        <Services />

        {/* Core Value Offerings (Innovation, Quality, Growth) */}
        <WhatWeOffer />

        {/* Dynamic Philosophy & Refactoring Sandbox */}
        <About />

        {/* Visionary Founder & CEO Spotlight Coordinates */}
        <Founder />

        {/* Quantitative Why Us Segment (Stress & contrast checks) */}
        <WhyChooseUs />

        {/* Premium Bento Tech Stack Framework Indices */}
        <TechStack />
      </main>

      {/* Structured Technical Signature Footer */}
      <Footer />

    </div>
  );
}
