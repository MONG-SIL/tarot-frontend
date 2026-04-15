import { ReactNode } from 'react';

interface ChipProps {
  children: ReactNode;
  variant?: 'default' | 'purple' | 'pink' | 'orange' | 'green';
  size?: 'sm' | 'md';
  className?: string;
}

export function Chip({ 
  children, 
  variant = 'default',
  size = 'md',
  className = ''
}: ChipProps) {
  const baseStyles = 'inline-flex items-center gap-1 rounded-full font-medium transition-all';
  
  const variantStyles = {
    default: 'bg-white/10 text-white/80',
    purple: 'bg-purple-500/30 text-purple-200 border border-purple-500/30',
    pink: 'bg-pink-500/30 text-pink-200 border border-pink-500/30',
    orange: 'bg-orange-500/30 text-orange-200 border border-orange-500/30',
    green: 'bg-green-500/30 text-green-200 border border-green-500/30'
  };

  const sizeStyles = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm'
  };
  
  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
      {children}
    </span>
  );
}
