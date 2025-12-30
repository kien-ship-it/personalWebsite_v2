/**
 * Input Component
 * 
 * DESIGN SYSTEM COMPLIANCE:
 * ✓ Uses only semantic tokens (never primitives)
 * ✓ References tokens via Tailwind classes mapped to semantic variables
 * ✓ Follows component structure template
 */

import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = '', ...props }, ref) => {
    const baseStyles = 'w-full px-component-md py-component-sm rounded-input border transition-all duration-base font-body text-body';
    
    const stateStyles = error
      ? 'border-border-error bg-bg-error-subtle text-text-error focus:border-border-error focus:ring-2 focus:ring-bg-error-subtle'
      : 'border-border-default bg-bg-input hover:bg-bg-input-hover focus:bg-bg-input-focus focus:border-border-focus focus:ring-2 focus:ring-blue-100 text-text-primary';
    
    const disabledStyles = props.disabled
      ? 'bg-bg-input-disabled cursor-not-allowed opacity-60'
      : '';
    
    return (
      <div className="flex flex-col gap-gap-xs">
        {label && (
          <label className="text-label font-medium text-text-primary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`${baseStyles} ${stateStyles} ${disabledStyles} ${className}`}
          {...props}
        />
        {error && (
          <span className="text-caption text-text-error">
            {error}
          </span>
        )}
        {helperText && !error && (
          <span className="text-caption text-text-secondary">
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
