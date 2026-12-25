import React from 'react';
import { ScrollLine } from './ScrollLine';

/** Original Treo line used on the About page. */
export function AboutScrollLine({ children }: { children: React.ReactNode }) {
  return (
    <ScrollLine
      label="about"
      nodes={[
        { label: 'Who we are', at: 0.04, x: 84 },
        { label: 'How we work', at: 0.42, x: 16 },
        { label: 'What we build', at: 0.78, x: 82 },
      ]}
    >
      {children}
    </ScrollLine>
  );
}
