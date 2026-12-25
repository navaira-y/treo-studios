import React from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  mask?: boolean;
  delay?: number;
}

/**
 * Kept for compatibility with older components. Content is always visible;
 * Treo motion is now the scroll-scrubbed line, not entrance reveals.
 */
export const Reveal: React.FC<RevealProps> = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);
