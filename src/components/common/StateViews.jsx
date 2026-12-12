import React from 'react';
import { Compass, AlertTriangle } from 'lucide-react';
import { Button } from './Button';

/**
 * Reusable editorial empty-state panel for filtered lists and dashboards.
 */
export const EmptyState = ({
  icon: Icon = Compass,
  title = 'Your next skill connection starts here.',
  description = 'Try adjusting your filters or exploring peers on campus.',
  actionLabel = null,
  onAction = null
}) => {
  return (
    <div className="p-10 text-center border-2 border-dashed border-charcoal-400 bg-white font-mono space-y-3">
      <div className="inline-flex p-3 bg-cream-100 border-2 border-charcoal-900 shadow-editorial-sm text-charcoal-900">
        <Icon className="w-6 h-6" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-bold text-charcoal-900">{title}</p>
        {description && <p className="text-xs text-charcoal-600 font-sans max-w-md mx-auto">{description}</p>}
      </div>
      {actionLabel && onAction && (
        <div className="pt-1">
          <Button variant="secondary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};

/**
 * Reusable editorial error-state panel with optional retry callback.
 */
export const ErrorState = ({
  title = 'Something went wrong.',
  description = 'An unexpected error occurred while rendering this view.',
  actionLabel = 'Reload Page',
  onAction = null
}) => {
  return (
    <div role="alert" className="p-8 border-2 border-charcoal-900 bg-red-50 shadow-editorial font-mono space-y-3 text-center max-w-lg mx-auto my-8">
      <div className="inline-flex p-2.5 bg-white border-2 border-charcoal-900 text-red-600">
        <AlertTriangle className="w-6 h-6" />
      </div>
      <h2 className="font-display font-black text-xl text-charcoal-900">{title}</h2>
      <p className="text-xs text-charcoal-700 font-sans">{description}</p>
      {onAction && (
        <div className="pt-2">
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};
