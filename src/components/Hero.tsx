import React, { useState, useEffect } from "react";
import { ArrowRight, Terminal, Sparkles, Code, Play, CheckCircle } from "lucide-react";

export default function Hero() {
  const [typedCode, setTypedCode] = useState("");
  const [activeTab, setActiveTab] = useState("api.ts");
  const fullCode = `// DocTypeSolution Web Agency API
import { createEngine } from "doctype-core";

const app = createEngine({
  framework: "React 19 / Vite",
  styling: "Tailwind CSS v4",
  optimization: "Server-side Hydration"
});

// Start building premium platforms
app.deploy("https://doctypesolution.com", {
  speed: "99/100 Lighthouse",
  uxLevel: "Elite Grade",
  integrity: "High Fidelity"
});

console.log("🚀 Project Compiled Successfully!");`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedCode(fullCode.slice(0, index));
      index++;
      if (index > fullCode.length) {
        clearInterval(interval);
      }
    }, 18);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden pt-36 pb-20 bg-linear-to-b from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 transition-colors duration-300">
      
      {/* Decorative background glow arrays */}
      <div className="absolute -top-30 -left-20 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute top-40 -right-40 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-175 h-75 rounded-full bg-blue-450/5 blur-3xl pointer-events-none" />

      {/* Grid Pattern overlays */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,76,245,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,76,245,0.03)_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Column Text & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          
          {/* Subheader Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50/80 dark:bg-blue-950/45 border border-blue-100/80 dark:border-blue-900/40 text-xs font-semibold text-[#0B4CF5] mb-6 self-center lg:self-start">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TOP-TIER FULL-STACK WEB DEVELOPMENT</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.12]">
            We Build Modern <br />
            <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Web Experiences
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-450 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            DocTypeSolution is an elite engineering agency. We formulate clean code architectures, premium glassmorphic UI designs, and blazing-fast performance indices into highly scalable custom web deployments.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
            <a
              href="https://wa.me/8801319877320"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto py-3.5 px-7 rounded-xl font-bold text-sm text-white bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-500/25 dark:shadow-none hover:shadow-xl hover:shadow-blue-500/35 hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              <span>Hire DocType Team</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Social Proof metrics */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200/60 dark:border-slate-850/60 max-w-md mx-auto lg:mx-0">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">100%</p>
              <p className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">Completion</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B4CF5] font-mono">50+</p>
              <p className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">Live Platforms</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">15+</p>
              <p className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">Active Techs</p>
            </div>
          </div>

        </div>

        {/* Right Column: Premium Dev Console Mockup */}
        <div className="lg:col-span-5 relative w-full flex items-center justify-center">
          
          {/* Aesthetic neon gradient rings behind the browser frame */}
          <div className="absolute w-[105%] h-[105%] rounded-3xl bg-linear-to-tr from-blue-500/20 to-indigo-500/10 blur-2xl -z-10" />

          {/* Core Code Terminal */}
          <div className="w-full bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden font-mono flex flex-col justify-between text-left h-105">
            
            {/* Tab Header bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center gap-1.5 md:gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 block" />
                
                <div className="h-4 w-px bg-slate-800 mx-2" />
                
                {/* Simulated IDE tab triggers */}
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setActiveTab("api.ts")}
                    className={`text-[10px] md:text-xs px-2.5 py-1 rounded transition-all cursor-pointer ${
                      activeTab === "api.ts" ? "bg-slate-950 text-white font-semibold" : "text-slate-550 hover:text-slate-400"
                    }`}
                  >
                    api.ts
                  </button>
                  <button
                    onClick={() => setActiveTab("schema.json")}
                    className={`text-[10px] md:text-xs px-2.5 py-1 rounded transition-all cursor-pointer ${
                      activeTab === "schema.json" ? "bg-slate-950 text-white font-semibold" : "text-slate-550 hover:text-slate-400"
                    }`}
                  >
                    schema.config
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded border border-slate-800">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
                <span className="text-[9px] text-indigo-400 select-none uppercase tracking-wide">ACTIVE</span>
              </div>
            </div>

            {/* Active Code Typing Workspace */}
            <div className="p-4 flex-1 text-slate-300 text-xs overflow-y-auto overflow-x-hidden leading-relaxed whitespace-pre-wrap select-none">
              {activeTab === "api.ts" ? (
                <div>
                  <span className="text-slate-400">{typedCode}</span>
                  <span className="w-1.5 h-4 bg-blue-500 inline-block animate-pulse ml-0.5 align-middle" />
                </div>
              ) : (
                <div className="space-y-1.5 text-slate-400 text-[11px]">
                  <p className="text-blue-400">{"{"}</p>
                  <p className="pl-4">"studio": <span className="text-emerald-400">"DocTypeSolution"</span>,</p>
                  <p className="pl-4">"tier": <span className="text-emerald-400">"High-End Developer Agency"</span>,</p>
                  <p className="pl-4">"velocity": <span className="text-yellow-400">"0.28 seconds hydration"</span>,</p>
                  <p className="pl-4">"cleanCodeArchitecture": <span className="text-indigo-400">true</span>,</p>
                  <p className="pl-4">"productionStandardUI": <span className="text-indigo-400">true</span>,</p>
                  <p className="pl-4">"location": <span className="text-emerald-400">"Global Distributed Network"</span>,</p>
                  <p className="pl-4">"endpoints": <span className="text-indigo-400">[ "/services", "/showcase" ]</span></p>
                  <p className="text-blue-400">{"}"}</p>
                </div>
              )}
            </div>

            {/* Simulated compilation terminal console details */}
            <div className="bg-slate-900 px-4 py-2.5 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 select-none">
              <span className="flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-blue-500" />
                <span>root@doctypesolution:~# compiled 0.28s</span>
              </span>
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                <span>Production ready_</span>
              </span>
            </div>

          </div>

          {/* Floating Glassmorphic UX Score Card decoration overlay */}
          <div className="absolute -bottom-6 -left-6 bg-white/80 dark:bg-slate-900/85 backdrop-blur-md p-4 rounded-xl border border-slate-200/50 dark:border-slate-800 shadow-xl max-w-50 hidden md:block">
            <p className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest">
              Lighthouse score
            </p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">99%</span>
              <span className="text-xs font-bold text-emerald-500">Perfect UX</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-2.5 overflow-hidden">
              <div className="bg-[#0B4CF5] h-full rounded-full w-[99%]" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
