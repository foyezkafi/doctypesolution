import React from "react";
import Logo from "./Logo";
import { ArrowUp, Facebook, Youtube, Instagram } from "lucide-react";

export default function Footer() {
  const scrollUp = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "Services", target: "services" },
    { label: "About Us", target: "about" },
    { label: "Founder", target: "founder" },
    { label: "Why DocType", target: "why-us" },
    { label: "Tech Stack", target: "tech-stack" }
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900 transition-all duration-300 relative select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Top Segment */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-12 border-b border-slate-900 gap-8">
          <div>
            <Logo className="h-9 w-9" showText={true} />
            <p className="text-xs text-slate-500 mt-3 max-w-sm leading-relaxed">
              Premium software engineering studio formulating clean, high-performance TypeScript components, secure web APIs, and responsive enterprise SaaS dashboards.
            </p>
          </div>

          <button
            onClick={scrollUp}
            className="p-3 bg-slate-900 border border-slate-800 text-slate-300 rounded-xl hover:text-white hover:border-[#0B4CF5] hover:bg-slate-850 hover:-translate-y-1 transition duration-300 cursor-pointer flex items-center gap-1.5 self-start md:self-auto"
            aria-label="Scroll Back to Top"
          >
            <span className="text-xs font-mono font-bold">TOP_OF_PAGE_</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Middle Segment splits columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 text-left">
          
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Engineering Units</h4>
            <div className="flex flex-col gap-2.5 text-xs text-slate-500 font-semibold">
              <span className="hover:text-blue-400">Frontend Fidelity React</span>
              <span className="hover:text-blue-400">Node API Controller Systems</span>
              <span className="hover:text-blue-400">Durable SQL Database Pools</span>
              <span className="hover:text-blue-400">Immersive Storefront Tunnels</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Navigation Coordinates</h4>
            <div className="flex flex-col gap-2.5 text-xs text-slate-500 font-semibold">
              {navLinks.slice(0, 3).map(l => (
                <button
                  key={l.label}
                  onClick={() => document.getElementById(l.target)?.scrollIntoView({ behavior: "smooth" })}
                  className="hover:text-blue-400 text-left cursor-pointer"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Evaluation Hubs</h4>
            <div className="flex flex-col gap-2.5 text-xs text-slate-500 font-semibold">
              {navLinks.slice(3).map(l => (
                <button
                  key={l.label}
                  onClick={() => document.getElementById(l.target)?.scrollIntoView({ behavior: "smooth" })}
                  className="hover:text-blue-400 text-left cursor-pointer"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Agency Telemetry</h4>
            <div className="flex flex-col gap-2.5 text-xs text-slate-500 font-semibold">
              <span className="text-white">Active Status: Available</span>
              <span>Primary Host: Cloud Run Container</span>
              <span>Internal Clock: UTC Active</span>
              <span className="text-[#0B4CF5] font-mono">STABILITY CORE // 100%</span>
            </div>
          </div>

        </div>

        {/* Bottom Segment */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-slate-900 gap-6 text-xs mt-4">
          <p className="text-slate-600 font-semibold text-center sm:text-left">
            © {new Date().getFullYear()} DocTypeSolution. All rights reserved. Built with precision and type-safe systems.
          </p>

          <div className="flex flex-wrap gap-4 items-center justify-center">
            <div className="flex gap-2">
              <a
                href="https://www.facebook.com/docTypesolution"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-slate-900 hover:bg-blue-950/40 border border-slate-800 hover:border-blue-500 text-slate-500 hover:text-blue-500 rounded-xl transition-all duration-300"
                title="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@doctypesolution"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-slate-900 hover:bg-red-950/40 border border-slate-800 hover:border-red-500 text-slate-500 hover:text-red-500 rounded-xl transition-all duration-300"
                title="YouTube Channel"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/doctype_solution/"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-slate-900 hover:bg-pink-950/40 border border-slate-800 hover:border-pink-500 text-slate-500 hover:text-pink-500 rounded-xl transition-all duration-300"
                title="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.tiktok.com/@doctype_solution"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-slate-900 hover:bg-teal-950/40 border border-slate-800 hover:border-teal-500 text-slate-500 hover:text-teal-400 rounded-xl transition-all duration-300 flex items-center justify-center"
                title="TikTok Profile"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
            <span className="text-[10px] font-mono font-bold uppercase text-slate-600 tracking-wider">
              Verification Node: Secure_
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
