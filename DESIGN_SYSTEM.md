# Design System Documentation

## Overview

This project implements a three-layer design system architecture that ensures consistency, maintainability, and scalability.

## Architecture

### Layer 1: Primitive Tokens
**Location:** `styles/tokens/primitives.css`

Raw, context-agnostic values that form the foundation of the design system.

**Rules:**
- Store as CSS custom properties
- Use descriptive but non-contextual names
- Never use semantic meaning in primitive names
- Group by type (color, spacing, typography, etc.)

**Naming Convention:**
- Colors: `--{color}-{shade}` (e.g., `--gray-100`, `--blue-500`)
- Spacing: `--space-{size}` (e.g., `--space-4`, `--space-8`)
- Typography: `--{property}-{value}` (e.g., `--font-sans`, `--text-sm`)

**Example:**
```css
:root {
  --gray-100: #f5f5f5;
  --blue-500: #3b82f6;
  --space-4: 1rem;
  --text-base: 1rem;
}
```

### Layer 2: Semantic Tokens
**Location:** `styles/tokens/semantic.css`

Context-specific tokens that reference primitive tokens and convey meaning.

**Rules:**
- MUST reference primitive tokens - never hardcode values
- Use intention-revealing names that describe usage, not appearance
- Include state variations (default, hover, active, disabled, focus)
- Group by function and context
- Document the intended use case for each token

**Naming Convention:**
- Colors: `--color-{context}-{property}-{state?}`
- Spacing: `--spacing-{context}-{property}`
- Typography: `--text-{context}-{property}`

**Required Categories:**
1. **Colors**
   - Background variants (page, surface, overlay)
   - Text variants (primary, secondary, muted, inverse)
   - Border variants (default, strong, subtle)
   - Interactive states (hover, active, focus, disabled)
   - Semantic colors (primary, success, warning, error, info)

2. **Spacing**
   - Component spacing (padding, gap)
   - Layout spacing (section, container)
   - Content spacing (inline, stack)

3. **Typography**
   - Font families (body, heading, mono)
   - Text sizes (body, heading levels, caption)
   - Line heights and letter spacing

**Example:**
```css
:root {
  --color-bg-primary: var(--blue-600);
  --color-text-primary: var(--gray-900);
  --spacing-component-md: var(--space-4);
  --text-size-body: var(--text-base);
}
```

### Layer 3: Components
**Location:** `components/`

Components that implement the design system using only semantic tokens.

**Critical Rule:**
Components MUST NEVER reference primitive tokens directly. Only semantic tokens are allowed.

**Forbidden Patterns:**
```tsx
// ❌ WRONG - Direct primitive usage
<div className="bg-blue-500 text-gray-900 p-4 rounded-md" />
```

**Required Patterns:**
```tsx
// ✅ CORRECT - Semantic token usage
<div className="bg-bg-primary text-text-on-primary p-component-md rounded-button" />
```

## Tailwind Configuration

The `tailwind.config.ts` file maps semantic tokens to Tailwind utility classes:

```typescript
theme: {
  extend: {
    colors: {
      'bg-primary': 'var(--color-bg-primary)',
      'text-primary': 'var(--color-text-primary)',
      // ... more semantic mappings
    },
    spacing: {
      'component-md': 'var(--spacing-component-md)',
      // ... more semantic mappings
    }
  }
}
```

## Component Development Guidelines

### 1. Component Structure Template

```tsx
/**
 * ComponentName Component
 * 
 * DESIGN SYSTEM COMPLIANCE:
 * ✓ Uses only semantic tokens (never primitives)
 * ✓ References tokens via Tailwind classes mapped to semantic variables
 * ✓ Follows component structure template
 */

interface ComponentProps {
  // Props definition
}

export function ComponentName({ ...props }: ComponentProps) {
  // Base styles using semantic tokens
  const baseStyles = 'bg-bg-surface text-text-primary p-component-md rounded-card';
  
  // State-specific styles using semantic tokens
  const hoverStyles = 'hover:bg-bg-surface-hover';
  
  return (
    <div className={`${baseStyles} ${hoverStyles}`}>
      {/* Component content */}
    </div>
  );
}
```

### 2. Validation Checklist

Before committing a component, verify:

- [ ] No direct color primitives (e.g., `bg-blue-500`, `text-gray-900`)
- [ ] No direct spacing primitives (e.g., `p-4`, `m-8`, `gap-2`)
- [ ] No direct typography primitives (e.g., `text-sm`, `text-2xl`)
- [ ] No direct radius primitives (e.g., `rounded-md`, `rounded-lg`)
- [ ] All styles use semantic token classes
- [ ] Component includes design system compliance comment
- [ ] States (hover, active, focus, disabled) use semantic tokens

### 3. Available Semantic Classes

#### Background Colors
- `bg-bg-page`, `bg-bg-surface`, `bg-bg-overlay`
- `bg-bg-primary`, `bg-bg-primary-hover`, `bg-bg-primary-active`
- `bg-bg-secondary`, `bg-bg-secondary-hover`
- `bg-bg-success`, `bg-bg-warning`, `bg-bg-error`, `bg-bg-info`
- `bg-bg-input`, `bg-bg-input-hover`, `bg-bg-input-focus`

#### Text Colors
- `text-text-primary`, `text-text-secondary`, `text-text-tertiary`, `text-text-muted`
- `text-text-link`, `text-text-link-hover`
- `text-text-success`, `text-text-warning`, `text-text-error`, `text-text-info`
- `text-text-on-primary`, `text-text-inverse`

#### Border Colors
- `border-border-default`, `border-border-strong`, `border-border-subtle`
- `border-border-hover`, `border-border-focus`
- `border-border-success`, `border-border-warning`, `border-border-error`

#### Spacing
- Component: `p-component-xs`, `p-component-sm`, `p-component-md`, `p-component-lg`, `p-component-xl`
- Gap: `gap-gap-xs`, `gap-gap-sm`, `gap-gap-md`, `gap-gap-lg`, `gap-gap-xl`
- Section: `py-section-xs`, `py-section-sm`, `py-section-md`, `py-section-lg`, `py-section-xl`

#### Typography
- Sizes: `text-body-sm`, `text-body`, `text-body-lg`
- Headings: `text-heading-1` through `text-heading-6`
- Families: `font-body`, `font-heading`, `font-mono`

#### Border Radius
- `rounded-button`, `rounded-input`, `rounded-card`, `rounded-modal`, `rounded-badge`, `rounded-avatar`

#### Shadows
- `shadow-card`, `shadow-card-hover`, `shadow-dropdown`, `shadow-modal`
- `shadow-button`, `shadow-button-hover`

## Dark Mode

Dark mode is automatically handled through semantic tokens. The `semantic.css` file includes a `@media (prefers-color-scheme: dark)` section that overrides semantic token values.

**Example:**
```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-page: var(--gray-950);
    --color-text-primary: var(--gray-50);
    /* ... more overrides */
  }
}
```

Components automatically adapt to dark mode without any changes because they reference semantic tokens.

## Adding New Tokens

### Adding a Primitive Token

1. Add to `styles/tokens/primitives.css`:
```css
--purple-500: #a855f7;
```

### Adding a Semantic Token

2. Add to `styles/tokens/semantic.css`:
```css
--color-bg-accent: var(--purple-500);
--color-bg-accent-hover: var(--purple-600);
```

3. Add to `tailwind.config.ts`:
```typescript
colors: {
  'bg-accent': 'var(--color-bg-accent)',
  'bg-accent-hover': 'var(--color-bg-accent-hover)',
}
```

4. Use in components:
```tsx
<div className="bg-bg-accent hover:bg-bg-accent-hover" />
```

## Best Practices

1. **Always use semantic tokens** - Never bypass the system
2. **Document intent** - Add comments explaining token usage
3. **Test dark mode** - Verify components work in both themes
4. **Maintain consistency** - Follow naming conventions strictly
5. **Review regularly** - Audit components for compliance
6. **Extend thoughtfully** - Only add tokens when truly needed

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
