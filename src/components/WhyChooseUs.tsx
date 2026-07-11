import React, { useState } from "react";
import { 
  Zap, 
  Cpu, 
  TrendingUp, 
  Sparkles, 
  FolderTree, 
  Grid, 
  Server, 
  Sliders, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";

export default function WhyChooseUs() {
  const [activeTab, setActiveTab] = useState<"delivery" | "code" | "scale" | "contrast">("delivery");

  // State for simulated scale server requests stress test
  const [trafficLoad, setTrafficLoad] = useState<number>(3); // steps from 1 to 5
  const getSimulatedScaleDetails = () => {
    if (trafficLoad === 1) return { req: "250 req/sec", latency: "2 ms", cpu: "4%", state: "Zero stress", color: "text-emerald-400" };
    if (trafficLoad === 2) return { req: "2,500 req/sec", latency: "3 ms", cpu: "12%", state: "Optimal hydration", color: "text-emerald-400" };
    if (trafficLoad === 3) return { req: "25,000 req/sec", latency: "5 ms", cpu: "28%", state: "Elastic clusters expanding", color: "text-emerald-400" };
    if (trafficLoad === 4) return { req: "250,000 req/sec", latency: "9 ms", cpu: "48%", state: "API nodes load balanced", color: "text-blue-400" };
    return { req: "1,200,000 req/sec", latency: "14 ms", cpu: "78%", state: "Spike load mitigated OK", color: "text-cyan-400" };
  };

  // State for accessibility contrast tester
  const colorSchemes = [
    { name: "DocType Elite-contrast", bg: "#030712", text: "#FFFFFF", ratio: "21.0 : 1", score: "AAA (Excellent)" },
    { name: "Blue Glow Accessible", bg: "#001B6B", text: "#63E2FF", ratio: "7.4 : 1", score: "AAA (Excellent)" },
    { name: "Muted Secondary Link", bg: "#FFFFFF", text: "#4B5563", ratio: "4.5 : 1", score: "AA (Accessible)" },
    { name: "Faded Warning Mockup", bg: "#FEF3C7", text: "#F59E0B", ratio: "2.1 : 1", score: "FAIL (Inaccessible)" }
  ];
  const [selectedScheme, setSelectedScheme] = useState(colorSchemes[0]);

  const whyUsCards = [
    {
      id: "delivery",
      title: "Fast agile delivery",
      icon: <Zap className="w-5 h-5 text-blue-500" />,
      tagline: "Weeks, never months.",
      description: "We work with pure component hierarchies and pre-configured deployment vectors, cutting out bloated agency overhead, and shipping safe platforms at rapid timelines."
    },
    {
      id: "code",
      title: "Clean architecture",
      icon: <FolderTree className="w-5 h-5 text-indigo-500" />,
      tagline: "Strict typed modular files.",
      description: "We enforce rigorous separation of duties across core project folders to ensure easy testing, swift on-boarding of junior devs, and simple subsequent scaling."
    },
    {
      id: "scale",
      title: "Scalable SaaS solutions",
      icon: <Server className="w-5 h-5 text-cyan-500" />,
      tagline: "1M+ concurrent support.",
      description: "Our backends leverage auto-scaling, smart in-memory caches, and connection pooling to absorb huge traffic loads with sub-millisecond response guarantees."
    },
    {
      id: "contrast",
      title: "Modern UI/UX standards",
      icon: <Sparkles className="w-5 h-5 text-purple-500" />,
      tagline: "AAA compliance & precision.",
      description: "Pristine alignment, luxurious text leading parameters, readable typography choices, and tested contrast values validate the elite agency mark."
    }
  ];

  const currentTabDetails = whyUsCards.find(c => c.id === activeTab) || whyUsCards[0];

  return (
    <section id="why-us" className="py-24 bg-slate-50 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/30 text-xs font-semibold text-[#0B4CF5] mb-4">
            <Sliders className="w-3.5 h-3.5" />
            <span>THE ENGINEER ADVANTAGE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Why Choose DocTypeSolution
          </h2>
          
          <p className="text-sm text-slate-500 dark:text-slate-405">
            Most agencies hire third-party content creators. We are pure local engineers. We write original code, execute strict math checks, and deliver hyper-optimized products.
          </p>
        </div>

        {/* Highlighted core Grid + interactive pane panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Interactive List Picker */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {whyUsCards.map((card) => {
                const isActive = activeTab === card.id;
                return (
                  <button
                    key={card.id}
                    onClick={() => setActiveTab(card.id as any)}
                    className={`w-full text-left p-5 rounded-xl border transition-all text-slate-900 duration-300 relative overflow-hidden group flex items-start gap-4 cursor-pointer ${
                      isActive
                        ? "bg-white dark:bg-slate-950 border-blue-500 shadow-md shadow-blue-500/5"
                        : "bg-white/50 dark:bg-slate-950/20 border-slate-200/50 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-950/40"
                    }`}
                  >
                    {/* Active dynamic visual marker decoration */}
                    {isActive && (
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-blue-600" />
                    )}

                    <div className="p-2.5 bg-slate-50 dark:bg-slate-900/80 border border-slate-150 dark:border-slate-850 rounded-lg group-hover:scale-110 transition-transform">
                      {card.icon}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {card.title}
                      </h3>
                      <p className="text-[10px] font-bold text-[#0B4CF5] font-mono uppercase mt-0.5">
                        {card.tagline}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                        {card.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Layout: LIVE INTERACTIVE VISUALIZER CORRESPONDING TO ACTIVE TAB */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-950/60 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-8 flex flex-col justify-between min-h-105 relative overflow-hidden shadow-xs">
            
            {/* Ambient visual gradient details */}
            <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-[#0B4CF5]/20 to-transparent" />

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-150 dark:border-slate-850 mb-6">
                <span className="text-[10px] font-mono tracking-widest text-[#0B4CF5] uppercase font-bold">
                  Live Interactive Verification Suite
                </span>
                <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase">
                  TAB://{activeTab}
                </span>
              </div>

              {/* CARD 1 RENDER: FAST DELIVER TIMELINE ROADMAP */}
              {activeTab === "delivery" && (
                <div className="space-y-6">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">Our Optimized Sprint Timeline</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    We cut meeting bloat. Here's our real, tested 4-week high-fidelity software compilation timeline:
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/30 text-xs text-[#0B4CF5] font-mono font-bold flex items-center justify-center shrink-0">
                        W1
                      </span>
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">UX & Architecture Blueprinting</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">We lock down Figma concepts, data schemas, and API routers within 5 business days.</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/30 text-xs text-[#0B4CF5] font-mono font-bold flex items-center justify-center shrink-0">
                        W2
                      </span>
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">Component Compilation & State Mounting</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">All modular UI layout structures are coded and mounted cleanly with immutable state hooks.</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/30 text-xs text-[#0B4CF5] font-mono font-bold flex items-center justify-center shrink-0">
                        W3
                      </span>
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">API Sync, Testing & Shading</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">We link backend controllers, write inputs validators, and apply detailed glassmorphic design touches.</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/20 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        W4
                      </span>
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">Testing Optimization & Deployment launch</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">Full audit checklists check contrast limits, loading latency speeds and responsive layout integrity.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* CARD 2 RENDER: CLEAN ARCHITECTURE DIRECTORY STRUCTURE */}
              {activeTab === "code" && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">Engineered Folder Isolation</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Our source trees prevent file clutter. We segregate modules cleanly so any developer can audit schemas:
                  </p>

                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-900 font-mono text-[11px] text-slate-400 leading-relaxed text-left">
                    <p className="text-indigo-400">📁 src/</p>
                    <p className="pl-4 text-sky-400">📁 components/ <span className="text-slate-650 text-[10px]">// Pure stateless visual layout modules</span></p>
                    <p className="pl-8 text-slate-500">├── Navbar.tsx</p>
                    <p className="pl-8 text-slate-500">├── Showcase.tsx</p>
                    <p className="pl-8 text-slate-500">└── ContactForm.tsx</p>
                    <p className="pl-4 text-emerald-400">📁 core/ <span className="text-slate-650 text-[10px]">// Reusable atomic hooks</span></p>
                    <p className="pl-8 text-slate-500">└── useCartState.ts</p>
                    <p className="pl-4 text-amber-400">📁 services/ <span className="text-slate-650 text-[10px]">// API proxies keeping keys secret</span></p>
                    <p className="pl-8 text-slate-500">└── checkoutController.ts</p>
                    <p className="pl-4 text-slate-500">├── types.ts <span className="text-slate-650 text-[10px]">// Global contract parameters</span></p>
                    <p className="pl-4 text-slate-500">└── App.tsx <span className="text-slate-650 text-[10px]">// Main hydration entry</span></p>
                  </div>
                </div>
              )}

              {/* CARD 3 RENDER: SCALABLE SOLUTIONS TRAFFIC SIMULATOR */}
              {activeTab === "scale" && (
                <div className="space-y-5">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">Platform Stress Testing Simulation</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Interactive Load Slider: Drag to scale simulated mock query requests per second and monitor virtual cluster server CPU and latency outputs.
                  </p>

                  {/* Slider Control */}
                  <div className="space-y-2 py-2 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-500">Low Load</span>
                      <span className="text-[#0B4CF5] font-bold">Stress Step: {trafficLoad} / 5</span>
                      <span className="text-slate-500">High Load</span>
                    </div>
                    
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={trafficLoad}
                      onChange={(e) => setTrafficLoad(parseInt(e.target.value))}
                      className="w-full accent-[#0B4CF5] cursor-pointer"
                    />
                  </div>

                  {/* Mock Telemetry Output Frame */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 space-y-2 text-left font-mono text-[11px]">
                    <div className="flex justify-between text-[#0B4CF5] font-semibold">
                      <span>TELEMETRY_SUITE_V2 // FEED</span>
                      <span className="animate-pulse">● FEED LOGS ACTIVE</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 pt-2 text-slate-350">
                      <div>
                        <p className="text-[10px] text-slate-500">REQUEST FREQUENCY</p>
                        <p className="text-sm font-bold text-white font-mono">{getSimulatedScaleDetails().req}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500">NODE LATENCY INDEX</p>
                        <p className="text-sm font-bold text-emerald-400 font-mono">{getSimulatedScaleDetails().latency}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500">CLUSTER CPU STRESS</p>
                        <p className="text-sm font-bold text-white font-mono">{getSimulatedScaleDetails().cpu}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500">POD AUTOMATED RESPONSE STATE</p>
                        <p className={`text-[10px] font-bold font-mono ${getSimulatedScaleDetails().color}`}>
                          {getSimulatedScaleDetails().state}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* CARD 4 RENDER: ACCESSIBILITY contrast tester */}
              {activeTab === "contrast" && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">AAA Accessibility Verification</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Click any design scheme below to load its values into our contrast ratio evaluation simulator:
                  </p>

                  {/* Buttons selection container */}
                  <div className="grid grid-cols-2 gap-2">
                    {colorSchemes.map((scm, sIdx) => {
                      const isSel = selectedScheme.name === scm.name;
                      return (
                        <button
                          key={sIdx}
                          onClick={() => setSelectedScheme(scm)}
                          className={`p-2.5 text-left rounded-xl border text-xs font-semibold transition cursor-pointer ${
                            isSel
                              ? "bg-slate-950 text-white border-blue-500"
                              : "bg-slate-50 dark:bg-slate-900 border-slate-150 dark:border-slate-850 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-bold truncate max-w-30">{scm.name}</span>
                            <span className={`text-[9px] font-mono font-bold uppercase ${
                              scm.score.includes("FAIL") ? "text-rose-400" : "text-emerald-400"
                            }`}>
                              {scm.score.split(" ")[0]}
                            </span>
                          </div>
                          
                          <div className="flex gap-1.5 mt-1">
                            <span className="w-4 h-4 rounded aspect-square border border-slate-200/40" style={{ backgroundColor: scm.bg }} />
                            <span className="w-4 h-4 rounded aspect-square border border-slate-200/40" style={{ backgroundColor: scm.text }} />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Contrast demonstration preview box */}
                  <div 
                    className="p-4 rounded-xl text-center border transition-all duration-300 relative flex flex-col justify-center items-center min-h-25"
                    style={{ backgroundColor: selectedScheme.bg, color: selectedScheme.text, borderColor: selectedScheme.score.includes("FAIL") ? "#EF4444" : "rgba(229, 231, 235, 0.15)" }}
                  >
                    <p className="text-sm font-bold tracking-tight">
                      This is a live layout sample reading DocType variables
                    </p>
                    <p className="text-[10px] font-mono opacity-80 mt-1">
                      Computed ratio: {selectedScheme.ratio} // Score: {selectedScheme.score}
                    </p>

                    {selectedScheme.score.includes("FAIL") ? (
                      <span className="absolute bottom-2 right-2 p-1 bg-rose-500 text-white text-[8px] font-mono uppercase font-bold rounded flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>Accessibility Limit Warning</span>
                      </span>
                    ) : (
                      <span className="absolute bottom-2 right-2 p-1 bg-emerald-500 text-white text-[8px] font-mono uppercase font-bold rounded flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>AAA Checked</span>
                      </span>
                    )}
                  </div>
                </div>
              )}

            </div>

            {/* Static segment description summarizing selected tab */}
            <div className="pt-6 border-t border-slate-150 dark:border-slate-850 mt-6 text-left flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold font-mono">DocType standard promise</p>
                <p className="text-xs text-slate-805 dark:text-slate-300 font-bold mt-0.5">
                  ✓ Verified: {currentTabDetails.title} is strictly checked across operations.
                </p>
              </div>
              
              <span className="text-xs font-mono font-bold text-[#0B4CF5] bg-blue-500/10 dark:bg-blue-500/10 px-2 py-1 rounded hidden sm:inline">
                VERIFIED STATUS 100%
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
