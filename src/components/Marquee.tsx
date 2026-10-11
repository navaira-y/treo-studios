import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const CAPABILITIES = ['Business analysis', 'Custom systems', 'AI automation'];

export const Marquee: React.FC = () => {
  const [paused, setPaused] = useState(false);
  return (
  <div data-paused={paused} className="capability-ticker" data-capability-ticker aria-label="Business analysis, custom systems, AI automation">
    <div className="capability-track">
      {[0, 1, 2, 3].map((copy) => (
        <div className="capability-group" key={copy} aria-hidden={copy > 0 ? true : undefined}>
          {CAPABILITIES.map((capability) => (
            <span key={capability} className="capability-item">
              {capability}<span className="capability-star" aria-hidden="true">✳</span>
            </span>
          ))}
        </div>
      ))}
    </div>
    <button type="button" className="ticker-toggle" aria-label={paused ? 'Resume capability ticker' : 'Pause capability ticker'} aria-pressed={paused} onClick={() => setPaused(!paused)}>
      {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
    </button>
  </div>
  );
};
