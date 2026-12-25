import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../utils/motion';

export const TreoLoader: React.FC = () => {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<'drawing' | 'leaving' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    try {
      return window.sessionStorage.getItem('treo-loader-seen') ? 'done' : 'drawing';
    } catch {
      return 'drawing';
    }
  });

  useEffect(() => {
    if (phase !== 'drawing') return;
    try { window.sessionStorage.setItem('treo-loader-seen', '1'); } catch { /* private mode */ }
    const leave = window.setTimeout(() => setPhase('leaving'), reduced ? 120 : 1450);
    const done = window.setTimeout(() => setPhase('done'), reduced ? 180 : 1900);
    return () => { window.clearTimeout(leave); window.clearTimeout(done); };
  }, [phase, reduced]);

  if (phase === 'done') return null;

  return (
    <div className={`treo-loader${phase === 'leaving' ? ' is-leaving' : ''}`} data-treo-loader aria-hidden="true">
      <div className="treo-loader-mark">
        <svg viewBox="180 110 640 640" focusable="false">
          <path
            className="treo-loader-path"
            d="M 400 160 L 228 160 L 228 360 L 400 360 L 590 160 L 772 160 L 772 360 L 580 360 L 400 540 L 400 710 L 600 710 L 600 520"
            pathLength={100}
          />
          <circle className="treo-loader-node treo-loader-node-start" cx="400" cy="160" r="34" />
          <circle className="treo-loader-node treo-loader-node-end" cx="600" cy="520" r="34" />
          <circle className="treo-loader-node-hole treo-loader-node-start" cx="400" cy="160" r="15" />
          <circle className="treo-loader-node-hole treo-loader-node-end" cx="600" cy="520" r="15" />
        </svg>
        <span>TREO STUDIOS</span>
      </div>
    </div>
  );
};
