import React, { useState } from "react";
import { Sparkles, ArrowRight, ShieldCheck, Heart, User, Check, Zap, Eye, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function About() {
  const [isRefactored, setIsRefactored] = useState(false);

  const rawJS = `// ❌ Messy, Unsafe Raw JavaScript
function handleUser(u) {
  let val = u.status; 
  if(val == 'active') {
    let r = [];
    for(var i=0; i<u.projects.length; i++) {
      if(u.projects[i].score > 80) {
        r.push(u.projects[i].title);
      }
    }
    return r;
  }
  return null;
}`;

  const cleanTS = `// 🟢 Safe, Clean DocType TypeScript
interface Project {
  title: string;
  score: number;
}

interface UserRecord {
  status: "active" | "suspended";
  projects: Project[];
}

export function fetchPremiumProjects(user: UserRecord): string[] {
  if (user.status !== "active") return [];
  
  return user.projects
    .filter(({ score }) => score > 80)
    .map(({ title }) => title);
}`;

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 relative">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column Narrative */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/30 text-xs font-semibold text-[#0B4CF5]">
              <User className="w-3.5 h-3.5" />
              <span>WHO WE ARE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              We Engineer the Web. <br />
              <span className="text-[#0B4CF5]">Specifically, High-Scale Web.</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              DocTypeSolution is composed of seasoned, hyper-focused software architects. We do not provide cookie-cutter, low-quality frameworks. Instead, we formulate dedicated digital ecosystems—bridging high-fidelity user interfaces, secure high-throughput backends, and fully integrated custom SaaS controls.
            </p>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Whether building an optimized multi-tier e-commerce checkout loop, structured analytics grids, or intuitive dashboard panels, we ensure every line of code is modular, type-safe, and self-documenting.
            </p>

            {/* Specialties grids with checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-4">
              <div className="flex gap-3 items-start">
                <div className="p-1 bg-blue-50 dark:bg-blue-950/50 text-[#0B4CF5] rounded-md shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Frontend Fidelity</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-450 mt-0.5">Component compilation optimized to achieve sub-second visual reactivity.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-1 bg-blue-50 dark:bg-blue-950/50 text-[#0B4CF5] rounded-md shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Bulletproof Backend</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-450 mt-0.5">Highly optimized systems, secured REST APIs, and instant DB hydration vectors.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-1 bg-blue-50 dark:bg-blue-950/50 text-[#0B4CF5] rounded-md shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Flawless UI/UX</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-450 mt-0.5">Minimalist spacing, modern typography pairings, and elegant custom styles.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-1 bg-blue-50 dark:bg-blue-950/50 text-[#0B4CF5] rounded-md shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Scalable Delivery</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-450 mt-0.5">Enterprise engineering structures that maintain performance even at load scale.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Code Refactoring interactive toy element */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            
            <div className="w-full bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col h-100">
              
              {/* Refactoring window header toolbar */}
              <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-750 block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-750 block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-750 block" />
                  <span className="text-xs font-mono text-slate-500 ml-2">code-evaluator.ts</span>
                </div>

                <div className="flex gap-1 bg-slate-950 p-1 rounded border border-slate-800">
                  <button
                    onClick={() => setIsRefactored(false)}
                    className={`text-[9px] px-2 py-0.5 font-mono rounded cursor-pointer ${
                      !isRefactored ? "bg-red-500/15 text-red-400 font-bold" : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    Legacy JS
                  </button>
                  <button
                    onClick={() => setIsRefactored(true)}
                    className={`text-[9px] px-2 py-0.5 font-mono rounded cursor-pointer ${
                      isRefactored ? "bg-emerald-500/15 text-emerald-400 font-bold" : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    Refactored TS
                  </button>
                </div>
              </div>

              {/* Displays Code Content inside monospace black container */}
              <div className="p-5 flex-1 overflow-auto text-slate-300 text-xs font-mono leading-relaxed whitespace-pre select-none">
                <AnimatePresence mode="wait">
                  {!isRefactored ? (
                    <motion.div
                      key="js-code"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-red-350"
                    >
                      {rawJS}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="ts-code"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-emerald-400"
                    >
                      {cleanTS}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Status Report Footer */}
              <div className="bg-slate-900 border-t border-slate-800 px-4 py-3 flex items-center justify-between text-[11px] font-mono select-none">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-blue-500" />
                  <span className="text-slate-500">
                    {!isRefactored ? "STATUS: UNSAFE_ANY" : "STATUS: HYDRATED_TYPE_STRICT"}
                  </span>
                </div>

                <button
                  id="about-refactor-btn"
                  onClick={() => setIsRefactored(!isRefactored)}
                  className={`px-3 py-1 rounded font-bold text-[10px] uppercase transition cursor-pointer flex items-center gap-1.5 ${
                    !isRefactored
                      ? "bg-[#0B4CF5] hover:bg-blue-600 text-white shadow-xs"
                      : "bg-slate-950 hover:bg-slate-850 text-slate-400"
                  }`}
                >
                  <Zap className={`w-3 h-3 ${!isRefactored ? "animate-pulse" : ""}`} />
                  <span>{!isRefactored ? "Refactor This Code_" : "Reset Simulator"}</span>
                </button>
              </div>

            </div>

            {/* Performance Stats relative to refactored state */}
            <div className="w-full mt-4 grid grid-cols-3 gap-2">
              <div className="bg-slate-50 dark:bg-slate-900/40 p-2 text-center rounded-lg border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] font-mono text-slate-450 uppercase">Readability</p>
                <p className={`text-md font-bold font-mono mt-0.5 ${isRefactored ? "text-emerald-500" : "text-slate-500"}`}>
                  {isRefactored ? "+400%" : "Low"}
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/40 p-2 text-center rounded-lg border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] font-mono text-slate-450 uppercase">Hydration</p>
                <p className={`text-md font-bold font-mono mt-0.5 ${isRefactored ? "text-emerald-500" : "text-slate-500"}`}>
                  {isRefactored ? "0.28s" : "1.42s"}
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900/40 p-2 text-center rounded-lg border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] font-mono text-slate-450 uppercase">Type Checks</p>
                <p className={`text-md font-bold font-mono mt-0.5 ${isRefactored ? "text-emerald-500" : "text-rose-400"}`}>
                  {isRefactored ? "Strict [OK]" : "None [FAIL]"}
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
