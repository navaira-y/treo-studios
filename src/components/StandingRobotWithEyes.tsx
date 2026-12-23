import React, { useState, useEffect, useRef, useId } from 'react';
import { sounds } from '../utils/sound';
import { useReducedMotion } from '../utils/motion';

interface StandingRobotWithEyesProps { className?: string; width?: number | string; height?: number | string; scale?: number; }

export const StandingRobotWithEyes: React.FC<StandingRobotWithEyesProps> = ({ className = '', width, height, scale = 1 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const happyTimer = useRef<ReturnType<typeof setTimeout>>();
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [happy, setHappy] = useState(false);
  const reduced = useReducedMotion();
  const glowId = useId().replace(/:/g, '') + '-glow';
  const dimension = (value?: number | string) => { const result = typeof value === 'number' ? value : parseFloat(value || ''); return Number.isFinite(result) && result > 0 ? result : undefined; };
  const imageHeight = dimension(height) ?? (dimension(width) ? dimension(width)! * (1625 / 968) : 340);
  const imageWidth = dimension(width) ?? imageHeight * (968 / 1625);

  useEffect(() => {
    let frame = 0;
    let pointer = { x: 0, y: 0 };
    const update = () => {
      frame = 0;
      const box = containerRef.current?.getBoundingClientRect();
      if (!box) return;
      const dx = (pointer.x - (box.left + box.width * .496)) / Math.max(180, window.innerWidth * .35);
      const dy = (pointer.y - (box.top + box.height * .277)) / Math.max(180, window.innerHeight * .35);
      // Keep both pupils following the pointer within the standing robot's visor.
      const x = Math.max(-1, Math.min(1, dx));
      const y = Math.max(-1, Math.min(1, dy));
      setLook({ x: x * 14, y: y * 17 });
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(update);
    };
    const reset = () => { cancelAnimationFrame(frame); frame = 0; setLook({ x: 0, y: 0 }); };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', reset);
    document.documentElement.addEventListener('pointerleave', reset);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', move); window.removeEventListener('blur', reset); document.documentElement.removeEventListener('pointerleave', reset); };
  }, []);

  useEffect(() => {
    if (reduced) return;
    let timeout: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => { setBlink(true); timeout = setTimeout(() => setBlink(false), 150); }, 4200);
    return () => { clearInterval(interval); clearTimeout(timeout); setBlink(false); };
  }, [reduced]);
  useEffect(() => () => clearTimeout(happyTimer.current), []);
  const greet = () => { sounds.playClick(); clearTimeout(happyTimer.current); setHappy(true); happyTimer.current = setTimeout(() => setHappy(false), 1300); };

  return <div ref={containerRef} role="button" tabIndex={0} aria-label="Say hello to Treo Bot" onClick={greet} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); greet(); } }} className={`relative inline-block select-none cursor-pointer pointer-events-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-petrol rounded-3xl ${className}`} style={{ width: imageWidth, height: imageHeight, transform: `scale(${scale})`, transformOrigin: 'bottom center' }}>
    <img src="/assets/robot/treo-friendly-standing-blank.webp" alt="Friendly Treo robot standing upright" width={968} height={1625} className="w-full h-full block pointer-events-none" draggable={false}/>
    <svg viewBox="0 0 968 1625" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      <defs><filter id={glowId} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <g>
        <g fill="none" stroke="#FAAA8C" strokeWidth="12" strokeLinecap="round" filter={`url(#${glowId})`}>
          <path d={happy ? 'M 448 525 Q 480 560 512 525' : 'M 450 527 Q 480 550 510 527'}/>
        </g>
        {[380,580].map(x => <g key={x}>
          {blink || happy ? <path d={blink ? `M ${x-34} 450 L ${x+34} 450` : `M ${x-36} 458 Q ${x} 410 ${x+36} 458`} fill="none" stroke="#FAAA8C" strokeWidth="14" strokeLinecap="round" filter={`url(#${glowId})`}/> : <>
            <ellipse cx={x} cy="450" rx="37" ry="45" fill="#FAAA8C" filter={`url(#${glowId})`}/>
            <g data-robot-pupil transform={`translate(${look.x} ${look.y})`}><ellipse cx={x} cy="450" rx="18" ry="23" fill="#012833"/><circle cx={x-5} cy="441" r="6" fill="#fff4eb"/></g>
          </>}
        </g>)}
      </g>
    </svg>
  </div>;
};
