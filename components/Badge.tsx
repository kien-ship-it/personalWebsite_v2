/**
 * Badge Component
 * 
 * DESIGN SYSTEM COMPLIANCE:
 * ✓ Uses only semantic tokens (never primitives)
 * ✓ References tokens via Tailwind classes mapped to semantic variables
 * ✓ Follows component structure template
 */

import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ 
  children, 
  variant = 'default', 
  size = 'md',
  className = '' 
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center rounded-badge font-medium transition-all duration-base';
  
  const variantStyles = {
    success: 'bg-bg-success-subtle text-text-success border border-border-success',
    warning: 'bg-bg-warning-subtle text-text-warning border border-border-warning',
    error: 'bg-bg-error-subtle text-text-error border border-border-error',
    info: 'bg-bg-info-subtle text-text-info border border-border-info',
    default: 'bg-bg-secondary text-text-primary border border-border-default',
  };
  
  const sizeStyles = {
    sm: 'px-component-sm py-component-xs text-caption',
    md: 'px-component-md py-component-xs text-body-sm',
  };
  
  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
      {children}
    </span>
  );
}
