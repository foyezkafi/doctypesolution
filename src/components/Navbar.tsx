import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import { Menu, X, ArrowUpRight, HelpCircle } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { label: "Services", target: "services" },
    { label: "About Us", target: "about" },
    { label: "Founder", target: "founder" },
    { label: "Why DocType", target: "why-us" },
    { label: "Tech Stack", target: "tech-stack" }
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md py-4 border-b border-slate-200/50 dark:border-slate-850/50 shadow-xs"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        
        {/* Brand Logo Anchor Link */}
        <a 
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="focus:outline-hidden"
        >
          <Logo className="h-9 w-9" showText={true} />
        </a>

        {/* Desktop Navigation Link Array */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollToSection(link.target)}
              className="text-sm font-semibold text-slate-600 hover:text-[#0B4CF5] dark:text-slate-300 dark:hover:text-blue-400 transition-colors duration-200 relative py-1.5 focus:outline-hidden cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Action Button & Collapsible Menu Trigger */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="https://wa.me/8801319877320"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-2.5 px-5 rounded-full text-xs font-bold text-white bg-[#0B4CF5] hover:bg-blue-600 transition-all duration-300 shadow-md shadow-blue-500/15 hover:shadow-lg hover:shadow-blue-500/30 hover:scale-[1.03] active:scale-95 cursor-pointer text-center"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Drawer Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-slate-700 dark:text-slate-300 hover:text-[#0B4CF5] transition focus:outline-hidden cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer Backing */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-950 border-b border-slate-150 dark:border-slate-850 shadow-xl overflow-hidden animate-fade-in-down">
          <div className="px-6 py-4 flex flex-col gap-3.5">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.target)}
                className="w-full text-left py-2 px-3 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-[#0B4CF5] dark:hover:text-blue-400 rounded-lg transition-all"
              >
                {link.label}
              </button>
            ))}
            
            <div className="h-px bg-slate-100 dark:bg-slate-850 my-2" />
            
            <a
              href="https://wa.me/8801319877320"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-3 bg-[#0B4CF5] text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/10 hover:bg-blue-600 transition block"
            >
              Start Your Project (WhatsApp)
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
