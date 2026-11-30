import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'emerald' | 'orange' | 'red' | 'blue' | 'rose' | 'slate' | 'amber';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'slate',
  size = 'md',
  className = '',
}) => {
  const variantStyles = {
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
    orange: 'bg-orange-500/10 text-orange-400 border-orange-500/25',
    red: 'bg-red-500/10 text-red-400 border-red-500/25',
    blue: 'bg-sky-500/10 text-sky-400 border-sky-500/25',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/25',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
    slate: 'bg-arena-800 text-arena-300 border-arena-700',
  };

  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-0.5',
    lg: 'text-sm px-3 py-1',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-md border tracking-wide uppercase ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
};
