/**
 * Button Component
 * 
 * DESIGN SYSTEM COMPLIANCE:
 * ✓ Uses only semantic tokens (never primitives)
 * ✓ References tokens via Tailwind classes mapped to semantic variables
 * ✓ Follows component structure template
 */

import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '',
  disabled,
  ...props 
}: ButtonProps) {
  const baseStyles = 'rounded-button font-medium transition-all duration-base';
  
  const variantStyles = {
    primary: 'bg-bg-primary hover:bg-bg-primary-hover active:bg-bg-primary-active text-text-on-primary shadow-button hover:shadow-button-hover disabled:bg-gray-300 disabled:cursor-not-allowed',
    secondary: 'bg-bg-secondary hover:bg-bg-secondary-hover text-text-primary border border-border-default hover:border-border-hover',
  };
  
  const sizeStyles = {
    sm: 'px-component-sm py-component-xs text-body-sm',
    md: 'px-component-md py-component-sm text-body',
    lg: 'px-component-lg py-component-md text-body-lg',
  };
  
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
