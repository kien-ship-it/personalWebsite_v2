# Next.js Project with Three-Layer Design System

A modern Next.js application built with TypeScript, Tailwind CSS, and a comprehensive three-layer design system architecture.

## Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom semantic tokens
- **Three-Layer Design System** (Primitives → Semantics → Components)
- **Dark Mode** support via CSS custom properties
- **Biome** for linting and formatting
- **Pre-built Components** (Button, Card, Input, Badge)

## Design System Architecture

This project implements a strict three-layer design system:

### Layer 1: Primitive Tokens
Raw values in `styles/tokens/primitives.css` - colors, spacing, typography, etc.

### Layer 2: Semantic Tokens
Context-specific tokens in `styles/tokens/semantic.css` that reference primitives.

### Layer 3: Components
React components that **only** use semantic tokens, never primitives.

**Critical Rule:** Components must never use primitive values like `bg-blue-500` or `p-4`. Always use semantic tokens like `bg-bg-primary` or `p-component-md`.

See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for complete documentation.

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the design system showcase.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
personal-website/
├── app/
│   ├── page.tsx          # Design system showcase page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles with token imports
├── components/
│   ├── Button.tsx        # Button component
│   ├── Card.tsx          # Card component
│   ├── Input.tsx         # Input component
│   ├── Badge.tsx         # Badge component
│   └── index.ts          # Component exports
├── styles/
│   └── tokens/
│       ├── primitives.css  # Layer 1: Raw values
│       └── semantic.css    # Layer 2: Contextual tokens
├── tailwind.config.ts    # Tailwind with semantic mappings
└── DESIGN_SYSTEM.md      # Complete design system docs
```

## Available Components

### Button
```tsx
<Button variant="primary" size="md">Click me</Button>
<Button variant="secondary" size="lg">Secondary</Button>
```

### Card
```tsx
<Card padding="md" hover>
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

### Input
```tsx
<Input 
  label="Username" 
  placeholder="Enter username"
  helperText="Choose a unique username"
/>
```

### Badge
```tsx
<Badge variant="success">Success</Badge>
<Badge variant="error">Error</Badge>
```

## Design System Usage

### ✓ Correct
```tsx
<div className="bg-bg-primary text-text-on-primary p-component-md rounded-button">
  Semantic tokens
</div>
```

### ✗ Forbidden
```tsx
<div className="bg-blue-500 text-white p-4 rounded-md">
  Primitive values
</div>
```

## Adding New Components

1. Create component in `components/`
2. Use only semantic token classes
3. Add design system compliance comment
4. Export from `components/index.ts`
5. Document in `DESIGN_SYSTEM.md`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run Biome linter

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Design System Documentation](./DESIGN_SYSTEM.md)

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new).
