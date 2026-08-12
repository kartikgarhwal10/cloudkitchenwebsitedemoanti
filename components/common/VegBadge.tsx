import React from 'react';

interface VegBadgeProps {
  isVeg: boolean;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function VegBadge({ isVeg, size = 'md', showLabel = false }: VegBadgeProps) {
  const sizeClasses = {
    sm: 'w-3.5 h-3.5 p-[2px]',
    md: 'w-4 h-4 p-[2.5px]',
    lg: 'w-5 h-5 p-[3px]',
  };

  const dotClasses = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5',
  };

  return (
    <div className="inline-flex items-center space-x-1.5">
      <div
        className={`border rounded flex items-center justify-center shrink-0 ${sizeClasses[size]} ${
          isVeg ? 'border-brand-veg bg-emerald-50/50' : 'border-brand-nonveg bg-rose-50/50'
        }`}
        title={isVeg ? 'Pure Vegetarian' : 'Non-Vegetarian'}
      >
        <div
          className={`rounded-full ${dotClasses[size]} ${
            isVeg ? 'bg-brand-veg' : 'bg-brand-nonveg'
          }`}
        />
      </div>
      {showLabel && (
        <span
          className={`text-xs font-semibold uppercase tracking-wider ${
            isVeg ? 'text-brand-veg' : 'text-brand-nonveg'
          }`}
        >
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </div>
  );
}
