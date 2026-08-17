import React from 'react';
import { Sparkles, Zap, Check } from 'lucide-react';

export const MatchScoreBadge = ({ score = 85, size = "md", showLabel = true, className = "" }) => {
  // Score color logic
  let ringColor = "stroke-coral-500";
  let bgBadge = "bg-coral-50 text-coral-600";
  if (score >= 90) {
    ringColor = "stroke-coral-500";
    bgBadge = "bg-coral-500 text-white";
  } else if (score >= 75) {
    ringColor = "stroke-sun-500";
    bgBadge = "bg-sun-400 text-charcoal-900";
  } else {
    ringColor = "stroke-charcoal-700";
    bgBadge = "bg-cream-300 text-charcoal-800";
  }

  const dimensions = {
    sm: { size: 44, stroke: 4, text: "text-xs font-bold" },
    md: { size: 64, stroke: 5, text: "text-base font-extrabold" },
    lg: { size: 88, stroke: 6, text: "text-2xl font-black" }
  }[size] || { size: 64, stroke: 5, text: "text-base font-extrabold" };

  const radius = (dimensions.size - dimensions.stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative inline-flex items-center justify-center">
        <svg width={dimensions.size} height={dimensions.size} className="transform -rotate-90">
          {/* Background Track */}
          <circle
            cx={dimensions.size / 2}
            cy={dimensions.size / 2}
            r={radius}
            className="stroke-cream-300"
            strokeWidth={dimensions.stroke}
            fill="transparent"
          />
          {/* Active Meter */}
          <circle
            cx={dimensions.size / 2}
            cy={dimensions.size / 2}
            r={radius}
            className={`${ringColor} transition-all duration-700 ease-out`}
            strokeWidth={dimensions.stroke}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>
        <div className={`absolute inset-0 flex flex-col items-center justify-center font-display ${dimensions.text} text-charcoal-900`}>
          <span>{score}%</span>
        </div>
      </div>
      {showLabel && (
        <span className="mt-1 font-mono text-[10px] uppercase tracking-wider font-bold text-coral-600 bg-coral-50 border border-coral-200 px-1.5 py-0.5">
          AI Match
        </span>
      )}
    </div>
  );
};

export const MatchBreakdownBar = ({ label, value, max = 40, color = "bg-coral-500" }) => {
  const pct = Math.min(100, Math.round((value / max) * 100));

  return (
    <div className="flex flex-col gap-1 w-full text-xs font-mono">
      <div className="flex justify-between items-center text-charcoal-700">
        <span className="font-semibold">{label}</span>
        <span className="font-bold text-charcoal-900">{value}/{max} ({pct}%)</span>
      </div>
      <div className="w-full h-2 bg-cream-200 border border-charcoal-900 overflow-hidden">
        <div
          className={`h-full ${color} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
