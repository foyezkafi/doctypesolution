import React, { useState } from "react";
import { 
  Atom, 
  Terminal, 
  Cpu, 
  Database, 
  Layers, 
  Compass, 
  Sparkles, 
  Star, 
  CheckCircle,
  Code
} from "lucide-react";

export default function TechStack() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const stackItems = [
    {
      name: "React 19",
      category: "Frontend",
      rating: 5,
      icon: <Atom className="w-8 h-8 text-[#0B4CF5]" />,
      description: "Our core component runtime layer. We leverage stateless layout abstractions and synchronized custom hooks for sub-second interface responses.",
      glowColor: "shadow-blue-500/10 hover:border-blue-500",
      benefit: "Atomic state reactivity"
    },
    {
      name: "Next.js 15",
      category: "Frontend/Hydration",
      rating: 5,
      icon: <Compass className="w-8 h-8 text-black dark:text-white" />,
      description: "Preferred framework for rich content hubs, catalog navigation, static generation and secure server components pipelines.",
      glowColor: "shadow-slate-550/10 hover:border-slate-400",
      benefit: "SEO ready & Server actions"
    },
    {
      name: "TypeScript",
      category: "Type Enforcement",
      rating: 5,
      icon: <Code className="w-8 h-8 text-[#0B4CF5]" />,
      description: "Rigorous typing contract. Zero loose JS variables. Ensures 100% build-time compile safety before server transit.",
      glowColor: "shadow-indigo-500/10 hover:border-indigo-500",
      benefit: "Compilation sanity contract"
    },
    {
      name: "Node.js",
      category: "Backend Engine",
      rating: 5,
      icon: <Cpu className="w-8 h-8 text-emerald-500" />,
      description: "Asynchronous, non-blocking backend runtime translating user queries into fast database reads and rapid cloud payloads.",
      glowColor: "shadow-emerald-500/10 hover:border-emerald-500",
      benefit: "High throughput event model"
    },
    {
      name: "Tailwind CSS v4",
      category: "Aesthetics & Styling",
      rating: 5,
      icon: <Layers className="w-8 h-8 text-cyan-500" />,
      description: "Lightweight utility design token compiler. Replaces bloated CSS documents with speedy inline caching metrics.",
      glowColor: "shadow-cyan-500/10 hover:border-cyan-500",
      benefit: "Lightweight CSS bundle"
    },
    {
      name: "MongoDB & SQL",
      category: "Durable Databases",
      rating: 4.8,
      icon: <Database className="w-8 h-8 text-yellow-500" />,
      description: "Durable persistence modules connecting indexing arrays and query pooling to handle multi-regional cluster syncing.",
      glowColor: "shadow-yellow-500/10 hover:border-yellow-500",
      benefit: "Low latency schema query"
    }
  ];

  return (
    <section id="tech-stack" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 relative">
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/30 text-xs font-semibold text-[#0B4CF5] mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>ENGINEER STACK DETAILS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Our Elite Tech Core Stack
          </h2>
          
          <p className="text-sm text-slate-500 dark:text-slate-400">
            We don't experiment on our clients with untested, volatile libraries. We build with a standardized, hyper-performant stack designed for elite durability, security, and velocity.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stackItems.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredTech(item.name)}
              onMouseLeave={() => setHoveredTech(null)}
              className={`bg-slate-50 dark:bg-slate-900/20 p-8 rounded-2xl border border-slate-150 dark:border-slate-850 hover:bg-white dark:hover:bg-slate-950 transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between group ${item.glowColor}`}
            >
              <div>
                
                {/* Tech logo & expertise header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850 rounded-xl group-hover:scale-110 transition-transform shadow-xs">
                    {item.icon}
                  </div>

                  {/* Rating indicator */}
                  <div className="flex flex-col items-end">
                    <span className="text-[9px] uppercase font-bold text-slate-400 font-mono tracking-wider">
                      DO TYPE MASTERY
                    </span>
                    <div className="flex items-center gap-0.5 mt-1 select-none text-amber-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-3 h-3 fill-current ${
                            star <= Math.floor(item.rating) ? "opacity-100" : "opacity-25"
                          }`} 
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                  <span className="text-[10px] font-mono text-slate-400 font-bold bg-slate-100 dark:bg-slate-900 px-1.5 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>

                <p className="text-[10px] uppercase font-bold text-[#0B4CF5] font-mono tracking-wider mb-3">
                  {item.benefit}
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-405 leading-relaxed">
                  {item.description}
                </p>

              </div>

              {/* Verified Badge Footer */}
              <div className="pt-6 border-t border-slate-150 dark:border-slate-850 flex items-center justify-between mt-6 text-left shrink-0">
                <span className="text-[9px] font-mono text-slate-400 uppercase">
                  READY TO HYDRATED
                </span>
                
                <div className="flex items-center gap-1 text-[10px] font-mono text-[#0B4CF5] font-bold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>100% Core Competent</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
