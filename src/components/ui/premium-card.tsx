import React from 'react';
import { cn } from '@/lib/utils';

interface PremiumCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** @deprecated Retained for call-site compatibility; the minimal design has no gradients. */
  gradient?: boolean;
}

/**
 * The app's base surface. Deliberately flat: a hairline border, a solid card
 * background, no blur, no gradient, no hover lift. Depth comes from spacing and
 * typographic hierarchy, not from effects.
 */
export function PremiumCard({ children, className, gradient: _gradient, ...props }: PremiumCardProps) {
  return (
    <div className={cn("rounded-lg border border-border bg-card p-6", className)} {...props}>
      {children}
    </div>
  );
}
