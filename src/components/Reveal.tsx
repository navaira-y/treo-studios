import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../utils/motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  mask?: boolean;
  delay?: number;
}

/** Content stays in the accessibility tree while its visual mask opens. */
export const Reveal: React.FC<RevealProps> = ({ children, className = '', mask = false, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={className}
      data-reveal={mask ? 'line' : 'block'}
      data-visible={visible || reduced}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
};
