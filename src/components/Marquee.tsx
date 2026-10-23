import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from '../utils/motion';

const ROWS = [
  ['Business planning', 'Websites & stores', 'Custom software'],
  ['Customer portals', 'Dashboards', 'Integrations', 'Practical AI'],
];

export const Marquee: React.FC = () => {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation[]>([]);
  const pausedRef = useRef(paused);

  useEffect(() => {
    const tracks = ref.current?.querySelectorAll<HTMLElement>('.service-tape-track');
    if (!tracks || reduced || typeof Element.prototype.animate !== 'function') return;
    const animations = Array.from(tracks, (track, index) => track.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }],
      { duration: index ? 42000 : 36000, iterations: Infinity, direction: index ? 'reverse' : 'normal' },
    ));
    animationRef.current = animations;
    if (pausedRef.current) animations.forEach(animation => animation.pause());
    let frame = 0;
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let speed = 1;
    let targetSpeed = 1;
    const scroll = () => {
      const now = performance.now();
      const velocity = Math.abs(window.scrollY - lastY) / Math.max(16, now - lastTime);
      targetSpeed = Math.min(5, 1 + velocity * 0.8);
      lastY = window.scrollY;
      lastTime = now;
      if (!frame && !pausedRef.current) frame = requestAnimationFrame(tick);
    };
    const tick = () => {
      speed += (targetSpeed - speed) * 0.12;
      targetSpeed += (1 - targetSpeed) * 0.07;
      animations.forEach(animation => animation.updatePlaybackRate(speed));
      frame = Math.abs(speed - 1) > 0.005 ? requestAnimationFrame(tick) : 0;
      if (!frame) animations.forEach(animation => animation.updatePlaybackRate(1));
    };
    window.addEventListener('scroll', scroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', scroll);
      cancelAnimationFrame(frame);
      animations.forEach(animation => animation.cancel());
      animationRef.current = [];
    };
  }, [reduced]);

  useEffect(() => {
    pausedRef.current = paused;
    animationRef.current.forEach(animation => paused ? animation.pause() : animation.play());
  }, [paused]);

  return (
    <div ref={ref} className="service-tapes" aria-label="What we build">
      {ROWS.map((items, row) => (
        <div className={`service-tape service-tape-${row}`} key={row}>
          <div className="service-tape-track">
            {[0, 1].map(copy => (
              <div className="service-tape-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {items.map(item => <span key={item}>{item}<span className="tape-flower" aria-hidden="true">✳</span></span>)}
              </div>
            ))}
          </div>
        </div>
      ))}
      {!reduced && <button className="tapes-toggle" type="button" aria-label={paused ? 'Resume moving services' : 'Pause moving services'} aria-pressed={paused} onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>}
    </div>
  );
};
