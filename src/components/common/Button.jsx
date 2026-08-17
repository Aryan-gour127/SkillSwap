import React from 'react';

export const Button = ({
  children,
  variant = 'primary', // primary (coral), navy (dark), secondary (cream), outline, ghost, danger
  size = 'md', // sm, md, lg
  className = '',
  icon: Icon = null,
  iconPosition = 'left',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-display font-bold transition-all duration-150 active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none select-none';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs gap-1.5 border-[1.5px] shadow-editorial-sm',
    md: 'px-5 py-2.5 text-sm gap-2 border-2 shadow-editorial',
    lg: 'px-7 py-3.5 text-base gap-2.5 border-2 shadow-editorial-lg'
  };

  const variantStyles = {
    primary: 'bg-coral-500 text-white border-charcoal-900 hover:bg-coral-600 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-editorial-lg',
    navy: 'bg-charcoal-900 text-cream-50 border-charcoal-900 hover:bg-charcoal-800 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-editorial-coral',
    secondary: 'bg-cream-200 text-charcoal-900 border-charcoal-900 hover:bg-cream-300 hover:-translate-x-0.5 hover:-translate-y-0.5',
    outline: 'bg-white text-charcoal-900 border-charcoal-900 hover:bg-cream-100 hover:-translate-x-0.5 hover:-translate-y-0.5',
    sun: 'bg-sun-400 text-charcoal-900 border-charcoal-900 hover:bg-sun-500 hover:-translate-x-0.5 hover:-translate-y-0.5',
    ghost: 'bg-transparent text-charcoal-900 border-transparent shadow-none hover:bg-cream-200',
    danger: 'bg-red-600 text-white border-charcoal-900 hover:bg-red-700 hover:-translate-x-0.5 hover:-translate-y-0.5'
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />}
        </>
      )}
    </button>
  );
};
