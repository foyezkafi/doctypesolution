import React from "react";
import mainlogo from '../components/images/logo.png';
interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "h-9 w-9", showText = true }: LogoProps) {
  return (
    <div className="flex items-center gap-3 select-none">
      {/* High-fidelity recreation of the DocTypeSolution folded D logo wrapper */}
      <img  src={mainlogo} alt="DocTypeSolution Logo"  className={`w-12 h-auto ${className}`} />
      
      {showText && (
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-sans bg-clip-text">
            DocType<span className="text-[#0B4CF5]">Solution</span>
          </span>
          <span className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-mono -mt-1 font-semibold dark:text-slate-400">
            Developer Agency
          </span>
        </div>
      )}
    </div>
  );
}
