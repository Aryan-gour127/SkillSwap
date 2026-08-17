import React from 'react';

/**
 * Multi-point starburst icon matching the reference editorial styling
 */
export const Starburst = ({ className = "w-10 h-10 text-coral-500", points = 12, fill = "currentColor" }) => {
  // Generate a multi-point star SVG path
  const cx = 50;
  const cy = 50;
  const outerRadius = 45;
  const innerRadius = 22;
  let path = "";
  
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / points;
    const x = cx + radius * Math.sin(angle);
    const y = cy - radius * Math.cos(angle);
    if (i === 0) {
      path += `M ${x.toFixed(2)} ${y.toFixed(2)}`;
    } else {
      path += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
    }
  }
  path += " Z";

  return (
    <svg viewBox="0 0 100 100" className={className} fill={fill}>
      <path d={path} />
    </svg>
  );
};

/**
 * Hand-drawn playful squiggle decorative element from the reference image
 */
export const Squiggle = ({ className = "w-16 h-8 text-coral-500", strokeWidth = 3 }) => {
  return (
    <svg viewBox="0 0 120 60" fill="none" className={className}>
      <path
        d="M10,45 C25,10 40,55 55,20 C70,-10 85,50 100,25 C108,12 115,30 118,38"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Spiral loop doodle
 */
export const DoodleLoop = ({ className = "w-14 h-14 text-coral-500" }) => {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className}>
      <path
        d="M20,60 C10,35 30,10 50,20 C70,30 65,60 40,65 C15,70 10,40 30,25 C45,15 60,30 60,50"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Comic burst badge (e.g., "NEW", "98% MATCH", "VERIFIED")
 */
export const ComicBadge = ({ text = "NEW", bg = "bg-sun-400", textColor = "text-charcoal-900", className = "" }) => {
  return (
    <div className={`relative inline-block ${className}`}>
      <div className={`px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider border-2 border-charcoal-900 shadow-editorial-sm ${bg} ${textColor} rotate-[-3deg] transform hover:rotate-0 transition-transform`}>
        {text}
      </div>
    </div>
  );
};

/**
 * SkillSwap Monogram Logo
 */
export const SkillSwapLogo = ({ size = "md", withText = true, className = "" }) => {
  const sizeClasses = {
    sm: "w-7 h-7 text-xs",
    md: "w-9 h-9 text-sm",
    lg: "w-12 h-12 text-base",
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Editorial logo shape */}
      <div className={`${sizeClasses[size] || sizeClasses.md} bg-coral-500 border-2 border-charcoal-900 rounded-sm flex items-center justify-center shadow-editorial-sm text-white font-black font-display relative overflow-hidden group`}>
        <div className="absolute inset-0 bg-charcoal-900 opacity-0 group-hover:opacity-10 transition-opacity" />
        <span className="tracking-tighter transform -translate-y-px">⚡</span>
      </div>
      {withText && (
        <div className="flex flex-col">
          <span className="font-display font-black text-xl tracking-tight text-charcoal-900 leading-none flex items-center gap-1">
            Skill<span className="text-coral-500">Swap</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-coral-500 ml-0.5 animate-pulse" />
          </span>
          <span className="text-[10px] font-mono tracking-widest text-charcoal-600 uppercase font-semibold mt-0.5">
            PEER SKILL ECONOMY
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * Grid line wrapper container with editorial frame
 */
export const EditorialFrame = ({ children, className = "", header = null, footer = null }) => {
  return (
    <div className={`border-2 border-charcoal-900 bg-white relative ${className}`}>
      {header && (
        <div className="border-b-2 border-charcoal-900 px-4 py-2.5 bg-cream-200 flex items-center justify-between font-mono text-xs uppercase tracking-wider font-bold">
          {header}
        </div>
      )}
      <div className="p-4 sm:p-6">{children}</div>
      {footer && (
        <div className="border-t-2 border-charcoal-900 px-4 py-2.5 bg-cream-50 font-mono text-xs text-charcoal-600">
          {footer}
        </div>
      )}
    </div>
  );
};
