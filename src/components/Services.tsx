import React from "react";
import { 
  Cpu, 
  Layers, 
  Server, 
  Palette, 
  ShoppingBag, 
  BarChart2, 
  CheckCircle,
  Gem,
  ArrowRight
} from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      id: "web-dev",
      title: "Custom Web Applications",
      icon: <Cpu className="w-6 h-6 text-[#0B4CF5]" />,
      short: "Full-stack robust solutions.",
      description: "End-to-end bespoke web architectures mapped exactly to your enterprise goals. We build high-velocity systems starting from database blueprints to stateful hydration routers.",
      highlights: ["Scalable distributed systems", "Clean TypeScript execution", "Optimized cloud deployments"],
      tech: ["Node.js", "TypeScript", "Express", "Vite"]
    },
    {
      id: "frontend",
      title: "Frontend Engineering (React)",
      icon: <Layers className="w-6 h-6 text-[#0B4CF5]" />,
      short: "Next-gen reactive layers.",
      description: "We craft cinematic, smooth, micro-animatable interfaces built in pure modern React and Tailwind CSS. Fully reactive layout shifting checks deliver absolute visual precision.",
      highlights: ["React 19 & Next.js builds", "Dynamic Tailwind configuration", "Zero Cumulative Layout Shift"],
      tech: ["React", "Next.js", "Tailwind CSS", "Motion"]
    },
    {
      id: "backend",
      title: "Backend & Secure Web APIs",
      icon: <Server className="w-6 h-6 text-[#0B4CF5]" />,
      short: "Blazing fast endpoints.",
      description: "Highly secured RESTful / GraphQL API architectures structured to parse millions of monthly telemetry queries with sub-millisecond response latency scores.",
      highlights: ["Strict input parsing schema", "JWT & OAuth authorization", "High throughput server configs"],
      tech: ["Node.js", "Express", "SQL / Mongo", "Docker"]
    },
    {
      id: "uiux",
      title: "High-End UI/UX Design",
      icon: <Palette className="w-6 h-6 text-[#0B4CF5]" />,
      short: "Polished modern aesthetics.",
      description: "We model sophisticated interactive mockups prioritizing optimal mouse targets, luxurious typography scaling, glassmorphic accents, and warm accessible negative space ratios.",
      highlights: ["High-fidelity wireframes", "Tailored typographic styling", "Interactivity flow logs"],
      tech: ["Figma Workspace", "Design Tokens", "Typography"]
    },
    {
      id: "ecommerce",
      title: "Immersive E-commerce Solutions",
      icon: <ShoppingBag className="w-6 h-6 text-[#0B4CF5]" />,
      short: "Optimized checkout tunnels.",
      description: "Elegant storefront arrays linking immediate client-side cart operations with bulletproof checkout tunnels to drive high user checkout conversion and prevent cart dropouts.",
      highlights: ["Stripe / PayPal API systems", "Instant coupon code validation", "Sleek shopping cart drawers"],
      tech: ["Atomic State", "Secure Checkout", "Inventory Sync"]
    },
    {
      id: "saas-apps",
      title: "Dashboard & SaaS Analytics",
      icon: <BarChart2 className="w-6 h-6 text-[#0B4CF5]" />,
      short: "Comprehensive metrics tracking.",
      description: "Rich interactive control panels delivering elegant data visualizations, responsive metrics widgets, and system telemetry feeds to guide actionable administrative controls.",
      highlights: ["Responsive SVG micro-charts", "Exportable data pipelines", "Instant view filters"],
      tech: ["Recharts", "SVG plots", "Real-Time Telemetry"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 relative">
      
      {/* Visual glowing layout elements */}
      <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/30 text-xs font-semibold text-[#0B4CF5] mb-4">
            <Gem className="w-3.5 h-3.5" />
            <span>ENGINEERING SERVICES ARRAY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Custom Software, Scaled Correctly
          </h2>
          
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            We provide elite development solutions engineered to run cleanly without technical baggage. We build your platform from index files to secure database synchronization.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((srv, idx) => (
            <div
              key={srv.id}
              id={`service-card-${srv.id}`}
              className="bg-slate-50 dark:bg-slate-900/20 rounded-2xl p-8 border border-slate-150 dark:border-slate-850 hover:border-blue-500/40 dark:hover:border-blue-500/40 shadow-xs hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group flex flex-col justify-between overflow-hidden relative"
            >
              {/* Top gradient highlight banner on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header Icon Block */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-white dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800 rounded-2xl group-hover:bg-[#0B4CF5] group-hover:text-white transition-all duration-300 shadow-xs">
                    <span className="group-hover:text-white [&_svg]:group-hover:text-white transition-colors">
                      {srv.icon}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 font-bold tracking-wider opacity-0 group-hover:opacity-100 transition-opacity uppercase">
                    Code ready 
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#0B4CF5] group-hover:translate-x-1 transition-all duration-300">
                  {srv.title}
                </h3>
                
                <p className="text-xs font-bold text-[#0B4CF5] uppercase tracking-wide font-mono mb-4">
                  {srv.short}
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-405 leading-relaxed mb-6">
                  {srv.description}
                </p>

                {/* Bullets feature metrics representation */}
                <ul className="space-y-2 mb-6 text-left">
                  {srv.highlights.map((hlt, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 font-semibold">
                      <CheckCircle className="w-3.5 h-3.5 text-[#0B4CF5]/80 shrink-0 mt-0.5" />
                      <span>{hlt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies chip tags footer */}
              <div className="pt-4 border-t border-slate-150 dark:border-slate-850 flex flex-wrap gap-1.5 mt-auto">
                {srv.tech.map((tch, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold text-slate-500 dark:text-slate-550 bg-white/80 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-800/80"
                  >
                    {tch}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
