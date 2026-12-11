import React from 'react';
import { Star, CheckCircle, AlertCircle, Info } from 'lucide-react';

export const ProgressBar = ({ value = 50, max = 100, label = "", color = "bg-coral-500", showPercentage = true }) => {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1 text-xs font-mono">
          {label && <span className="font-semibold text-charcoal-800">{label}</span>}
          {showPercentage && <span className="font-bold text-charcoal-900">{percentage}%</span>}
        </div>
      )}
      <div className="w-full h-2.5 bg-cream-200 border border-charcoal-900 overflow-hidden relative">
        <div
          className={`h-full ${color} transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export const RatingStars = ({ rating = 5.0, count = null, size = "sm", interactive = false, onRate = null }) => {
  const sizeMap = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-6 h-6"
  };

  return (
    <div className="inline-flex items-center gap-1">
      <div className="flex items-center text-amber-500">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onRate && onRate(star)}
            className={`${interactive ? 'cursor-pointer hover:scale-125 transition-transform' : 'cursor-default'}`}
          >
            <Star
              className={`${sizeMap[size]} ${
                star <= rating
                  ? 'fill-amber-400 text-amber-500'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
      <span className="font-mono text-xs font-bold text-charcoal-900 ml-1">
        {Number(rating).toFixed(1)}
      </span>
      {count !== null && (
        <span className="font-mono text-[11px] text-charcoal-500">
          ({count})
        </span>
      )}
    </div>
  );
};

export const Toast = ({ toast, onClose }) => {
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-coral-600 flex-shrink-0" />
  };

  const bgColors = {
    success: "bg-emerald-50 border-emerald-800",
    error: "bg-red-50 border-red-800",
    info: "bg-cream-100 border-charcoal-900"
  };

  return (
    <div
      role="region"
      aria-label="Notifications"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 pointer-events-none"
    >
      {toast && (
        <div className={`pointer-events-auto animate-bounce-short flex items-center gap-3 px-4 py-3 bg-white border-2 border-charcoal-900 shadow-editorial-lg max-w-md ${bgColors[toast.type] || ''}`}>
          {icons[toast.type] || icons.info}
          <p className="text-sm font-medium text-charcoal-900 flex-1">{toast.message}</p>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={onClose}
            className="text-xs font-mono font-bold text-charcoal-500 hover:text-charcoal-900 ml-2"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};
