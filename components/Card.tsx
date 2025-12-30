/**
 * Card Component
 * 
 * DESIGN SYSTEM COMPLIANCE:
 * ✓ Uses only semantic tokens (never primitives)
 * ✓ References tokens via Tailwind classes mapped to semantic variables
 * ✓ Follows component structure template
 */

import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Card({ 
  children, 
  hover = false, 
  padding = 'md',
  className = '' 
}: CardProps) {
  const baseStyles = 'bg-bg-surface border border-border-default rounded-card shadow-card transition-all duration-base';
  
  const hoverStyles = hover 
    ? 'hover:bg-bg-surface-hover hover:shadow-card-hover hover:border-border-hover cursor-pointer' 
    : '';
  
  const paddingStyles = {
    sm: 'p-component-sm',
    md: 'p-component-md',
    lg: 'p-component-lg',
  };
  
  return (
    <div className={`${baseStyles} ${hoverStyles} ${paddingStyles[padding]} ${className}`}>
      {children}
    </div>
  );
}
