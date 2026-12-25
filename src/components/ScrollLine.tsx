import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../utils/motion';

export interface ScrollLineNode {
  label: string;
  /** Position down the wrapped story, from 0 to 1. */
  at: number;
  /** Horizontal position as a percentage of the wrapper width. */
  x: number;
}

interface ScrollLineProps {
  children: React.ReactNode;
  className?: string;
  nodes?: ScrollLineNode[];
  label?: string;
}

/**
 * Original Treo scroll line. A pale ghost path is always present and the
 * saturated stroke is scrubbed directly to scroll position, so it draws
 * down as the visitor scrolls and retreats when they scroll back up.
 */
export const ScrollLine: React.FC<ScrollLineProps> = ({ children, className = '', nodes = [], label = 'page' }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const path = progressPathRef.current;
    if (!root || !path) return;

    const length = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 1000;
    path.style.strokeDasharray = String(length);
    let frame = 0;

    const draw = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight * 0.18);
      const progress = reduced
        ? 1
        : Math.min(1, Math.max(0, (window.innerHeight * 0.72 - rect.top) / travel));
      path.style.strokeDashoffset = String(length * (1 - progress));
      root.style.setProperty('--scroll-line-progress', progress.toFixed(4));
      root.dataset.scrollProgress = progress.toFixed(4);
      root.querySelectorAll<HTMLElement>('[data-scroll-node]').forEach((node) => {
        const at = Number(node.dataset.at || 0);
        node.dataset.active = String(progress >= at);
      });
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    draw();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    observer?.observe(root);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reduced]);

  const path = 'M 842 -20 C 700 54, 238 62, 176 142 C 112 224, 300 292, 548 318 C 796 344, 884 404, 842 486 C 800 568, 548 590, 356 622 C 164 654, 116 730, 196 806 C 276 882, 620 884, 760 938 C 826 964, 812 992, 690 1020';

  return (
    <div ref={rootRef} className={`scroll-line ${className}`} data-scroll-line={label}>
      <svg className="scroll-line-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="scroll-line-track" d={path} vectorEffect="non-scaling-stroke" />
        <path ref={progressPathRef} className="scroll-line-progress" d={path} vectorEffect="non-scaling-stroke" />
      </svg>
      {nodes.map((node) => (
        <span
          key={`${node.label}-${node.at}`}
          className="scroll-line-node"
          data-scroll-node
          data-at={node.at}
          data-active={reduced ? 'true' : 'false'}
          style={{ left: `${node.x}%`, top: `${node.at * 100}%` }}
          aria-hidden="true"
        >
          <i />
          <em>{node.label}</em>
        </span>
      ))}
      <div className="scroll-line-content">{children}</div>
    </div>
  );
};
