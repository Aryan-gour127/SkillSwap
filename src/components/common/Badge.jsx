import React from 'react';
import { CheckCircle2, Award, Zap, Sparkles } from 'lucide-react';

export const Badge = ({
  children,
  variant = 'default', // default, coral, sun, navy, verified, outline
  size = 'md', // sm, md
  icon: Icon = null,
  className = ''
}) => {
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[11px]',
    md: 'px-2.5 py-1 text-xs'
  };

  const variantStyles = {
    default: 'bg-cream-200 text-charcoal-900 border border-charcoal-900',
    coral: 'bg-coral-500 text-white border border-charcoal-900',
    sun: 'bg-sun-400 text-charcoal-900 border border-charcoal-900 font-bold',
    navy: 'bg-charcoal-900 text-cream-50 border border-charcoal-900',
    olive: 'bg-olive-500 text-white border border-charcoal-900',
    outline: 'bg-transparent text-charcoal-800 border border-charcoal-900',
    verified: 'bg-emerald-50 text-emerald-800 border border-emerald-700 font-bold'
  };

  return (
    <span className={`inline-flex items-center gap-1 font-mono tracking-tight font-medium uppercase ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {Icon && <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />}
      {children}
    </span>
  );
};

export const VerifiedBadge = ({ level = "Expert", className = "" }) => {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-900 border border-charcoal-900 text-[11px] font-mono font-bold shadow-editorial-sm ${className}`}>
      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
      <span>{level} Verified</span>
    </span>
  );
};
