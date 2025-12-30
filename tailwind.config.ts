import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background colors (semantic)
        'bg-page': 'var(--color-bg-page)',
        'bg-surface': 'var(--color-bg-surface)',
        'bg-surface-hover': 'var(--color-bg-surface-hover)',
        'bg-surface-active': 'var(--color-bg-surface-active)',
        'bg-overlay': 'var(--color-bg-overlay)',
        'bg-primary': 'var(--color-bg-primary)',
        'bg-primary-hover': 'var(--color-bg-primary-hover)',
        'bg-primary-active': 'var(--color-bg-primary-active)',
        'bg-secondary': 'var(--color-bg-secondary)',
        'bg-secondary-hover': 'var(--color-bg-secondary-hover)',
        'bg-input': 'var(--color-bg-input)',
        'bg-input-hover': 'var(--color-bg-input-hover)',
        'bg-input-focus': 'var(--color-bg-input-focus)',
        'bg-success': 'var(--color-bg-success)',
        'bg-success-subtle': 'var(--color-bg-success-subtle)',
        'bg-warning': 'var(--color-bg-warning)',
        'bg-warning-subtle': 'var(--color-bg-warning-subtle)',
        'bg-error': 'var(--color-bg-error)',
        'bg-error-subtle': 'var(--color-bg-error-subtle)',
        'bg-info': 'var(--color-bg-info)',
        'bg-info-subtle': 'var(--color-bg-info-subtle)',
        
        // Text colors (semantic)
        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        'text-tertiary': 'var(--color-text-tertiary)',
        'text-muted': 'var(--color-text-muted)',
        'text-inverse': 'var(--color-text-inverse)',
        'text-link': 'var(--color-text-link)',
        'text-link-hover': 'var(--color-text-link-hover)',
        'text-success': 'var(--color-text-success)',
        'text-warning': 'var(--color-text-warning)',
        'text-error': 'var(--color-text-error)',
        'text-info': 'var(--color-text-info)',
        'text-on-primary': 'var(--color-text-on-primary)',
        
        // Border colors (semantic)
        'border-default': 'var(--color-border-default)',
        'border-strong': 'var(--color-border-strong)',
        'border-subtle': 'var(--color-border-subtle)',
        'border-hover': 'var(--color-border-hover)',
        'border-focus': 'var(--color-border-focus)',
        'border-success': 'var(--color-border-success)',
        'border-warning': 'var(--color-border-warning)',
        'border-error': 'var(--color-border-error)',
        'border-primary': 'var(--color-border-primary)',
      },
      spacing: {
        // Component spacing (semantic)
        'component-xs': 'var(--spacing-component-xs)',
        'component-sm': 'var(--spacing-component-sm)',
        'component-md': 'var(--spacing-component-md)',
        'component-lg': 'var(--spacing-component-lg)',
        'component-xl': 'var(--spacing-component-xl)',
        
        // Gap spacing (semantic)
        'gap-xs': 'var(--spacing-gap-xs)',
        'gap-sm': 'var(--spacing-gap-sm)',
        'gap-md': 'var(--spacing-gap-md)',
        'gap-lg': 'var(--spacing-gap-lg)',
        'gap-xl': 'var(--spacing-gap-xl)',
        
        // Section spacing (semantic)
        'section-xs': 'var(--spacing-section-xs)',
        'section-sm': 'var(--spacing-section-sm)',
        'section-md': 'var(--spacing-section-md)',
        'section-lg': 'var(--spacing-section-lg)',
        'section-xl': 'var(--spacing-section-xl)',
      },
      fontFamily: {
        'body': 'var(--text-font-body)',
        'heading': 'var(--text-font-heading)',
        'mono': 'var(--text-font-mono)',
      },
      fontSize: {
        'body-sm': 'var(--text-size-body-sm)',
        'body': 'var(--text-size-body)',
        'body-lg': 'var(--text-size-body-lg)',
        'heading-1': 'var(--text-size-heading-1)',
        'heading-2': 'var(--text-size-heading-2)',
        'heading-3': 'var(--text-size-heading-3)',
        'heading-4': 'var(--text-size-heading-4)',
        'heading-5': 'var(--text-size-heading-5)',
        'heading-6': 'var(--text-size-heading-6)',
        'caption': 'var(--text-size-caption)',
        'label': 'var(--text-size-label)',
      },
      borderRadius: {
        'button': 'var(--radius-button)',
        'input': 'var(--radius-input)',
        'card': 'var(--radius-card)',
        'modal': 'var(--radius-modal)',
        'badge': 'var(--radius-badge)',
        'avatar': 'var(--radius-avatar)',
      },
      boxShadow: {
        'card': 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        'dropdown': 'var(--shadow-dropdown)',
        'modal': 'var(--shadow-modal)',
        'button': 'var(--shadow-button)',
        'button-hover': 'var(--shadow-button-hover)',
      },
      transitionDuration: {
        'fast': 'var(--duration-150)',
        'base': 'var(--duration-200)',
        'slow': 'var(--duration-300)',
      },
      transitionTimingFunction: {
        'smooth': 'var(--ease-in-out)',
      },
    },
  },
  plugins: [],
};

export default config;
