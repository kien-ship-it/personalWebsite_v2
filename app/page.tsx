'use client';

import { Button, Card, Input, Badge } from '@/components';
import { useState } from 'react';

export default function Home() {
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (e.target.value.length < 3 && e.target.value.length > 0) {
      setInputError('Must be at least 3 characters');
    } else {
      setInputError('');
    }
  };

  return (
    <div className="min-h-screen py-section-lg px-component-lg">
      <div className="max-w-6xl mx-auto">
        <header className="mb-section-lg">
          <h1 className="text-heading-1 font-heading font-bold text-text-primary mb-gap-md">
            Design System Showcase
          </h1>
          <p className="text-body-lg text-text-secondary max-w-3xl">
            This Next.js project follows a three-layer design system architecture with primitive tokens, 
            semantic tokens, and components that never reference primitives directly.
          </p>
        </header>

        <div className="flex flex-col gap-section-md">
          <section>
            <h2 className="text-heading-3 font-heading font-bold text-text-primary mb-gap-lg">
              Buttons
            </h2>
            <Card padding="lg">
              <div className="flex flex-wrap gap-gap-md items-center">
                <Button variant="primary" size="sm">Small Primary</Button>
                <Button variant="primary" size="md">Medium Primary</Button>
                <Button variant="primary" size="lg">Large Primary</Button>
                <Button variant="secondary" size="md">Secondary</Button>
                <Button variant="primary" size="md" disabled>Disabled</Button>
              </div>
            </Card>
          </section>

          <section>
            <h2 className="text-heading-3 font-heading font-bold text-text-primary mb-gap-lg">
              Cards
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gap-lg">
              <Card padding="md">
                <h3 className="text-heading-5 font-semibold text-text-primary mb-gap-sm">
                  Static Card
                </h3>
                <p className="text-body text-text-secondary">
                  This card has no hover effects.
                </p>
              </Card>
              
              <Card padding="md" hover>
                <h3 className="text-heading-5 font-semibold text-text-primary mb-gap-sm">
                  Hover Card
                </h3>
                <p className="text-body text-text-secondary">
                  Hover over this card to see the effect.
                </p>
              </Card>
              
              <Card padding="lg">
                <h3 className="text-heading-5 font-semibold text-text-primary mb-gap-sm">
                  Large Padding
                </h3>
                <p className="text-body text-text-secondary">
                  This card has larger padding.
                </p>
              </Card>
            </div>
          </section>

          <section>
            <h2 className="text-heading-3 font-heading font-bold text-text-primary mb-gap-lg">
              Inputs
            </h2>
            <Card padding="lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gap-lg">
                <Input 
                  label="Username" 
                  placeholder="Enter your username"
                  helperText="Choose a unique username"
                />
                <Input 
                  label="Email" 
                  type="email"
                  placeholder="your@email.com"
                />
                <Input 
                  label="Test Validation" 
                  value={inputValue}
                  onChange={handleInputChange}
                  error={inputError}
                  placeholder="Type at least 3 characters"
                />
                <Input 
                  label="Disabled Input" 
                  disabled
                  value="Cannot edit this"
                />
              </div>
            </Card>
          </section>

          <section>
            <h2 className="text-heading-3 font-heading font-bold text-text-primary mb-gap-lg">
              Badges
            </h2>
            <Card padding="lg">
              <div className="flex flex-wrap gap-gap-md items-center">
                <Badge variant="default">Default</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
                <Badge variant="info">Info</Badge>
                <Badge variant="success" size="sm">Small Badge</Badge>
              </div>
            </Card>
          </section>

          <section>
            <h2 className="text-heading-3 font-heading font-bold text-text-primary mb-gap-lg">
              Typography
            </h2>
            <Card padding="lg">
              <div className="flex flex-col gap-gap-lg">
                <div>
                  <h1 className="text-heading-1 font-heading font-bold text-text-primary">Heading 1</h1>
                  <h2 className="text-heading-2 font-heading font-bold text-text-primary">Heading 2</h2>
                  <h3 className="text-heading-3 font-heading font-bold text-text-primary">Heading 3</h3>
                  <h4 className="text-heading-4 font-heading font-bold text-text-primary">Heading 4</h4>
                  <h5 className="text-heading-5 font-heading font-bold text-text-primary">Heading 5</h5>
                  <h6 className="text-heading-6 font-heading font-bold text-text-primary">Heading 6</h6>
                </div>
                <div>
                  <p className="text-body-lg text-text-primary mb-gap-sm">Large body text</p>
                  <p className="text-body text-text-primary mb-gap-sm">Regular body text</p>
                  <p className="text-body-sm text-text-secondary mb-gap-sm">Small body text (secondary)</p>
                  <p className="text-caption text-text-tertiary">Caption text (tertiary)</p>
                </div>
              </div>
            </Card>
          </section>

          <section>
            <h2 className="text-heading-3 font-heading font-bold text-text-primary mb-gap-lg">
              Design System Rules
            </h2>
            <Card padding="lg">
              <div className="flex flex-col gap-gap-md">
                <div>
                  <h3 className="text-heading-5 font-semibold text-text-success mb-gap-sm">✓ Correct Usage</h3>
                  <code className="text-caption font-mono bg-bg-success-subtle text-text-success px-component-sm py-component-xs rounded-input">
                    className="bg-bg-primary text-text-on-primary"
                  </code>
                </div>
                <div>
                  <h3 className="text-heading-5 font-semibold text-text-error mb-gap-sm">✗ Forbidden Usage</h3>
                  <code className="text-caption font-mono bg-bg-error-subtle text-text-error px-component-sm py-component-xs rounded-input line-through">
                    className="bg-blue-500 text-white"
                  </code>
                </div>
                <p className="text-body text-text-secondary">
                  Components must always use semantic tokens (like <code className="font-mono">bg-bg-primary</code>) 
                  and never primitive tokens (like <code className="font-mono">bg-blue-500</code>).
                </p>
              </div>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
