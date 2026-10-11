import React, { useEffect, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;
    let pointer = false;
    const target = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    const hide = () => {
      visible = false;
      window.cancelAnimationFrame(frame);
      frame = 0;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };
    const drawRing = () => {
      frame = 0;
      if (!visible) return;
      trail.x += (target.x - trail.x) * 0.22;
      trail.y += (target.y - trail.y) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0) translate(-50%, -50%) scale(${pointer ? 1.4 : 1})`;
      }
      if (Math.abs(target.x - trail.x) + Math.abs(target.y - trail.y) > 0.1) frame = window.requestAnimationFrame(drawRing);
    };
    const move = (event: PointerEvent) => {
      if (!fine.matches || reduced.matches || event.pointerType === 'touch') { hide(); return; }
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) { trail.x = target.x; trail.y = target.y; }
      visible = true;
      const element = event.target as Element | null;
      pointer = Boolean(element?.closest('button, a, input, textarea, select, [role="button"]'));
      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) ringRef.current.style.opacity = '1';
      if (!frame) frame = window.requestAnimationFrame(drawRing);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    fine.addEventListener('change', hide);
    reduced.addEventListener('change', hide);
    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      fine.removeEventListener('change', hide);
      reduced.removeEventListener('change', hide);
    };
  }, []);

  return <div aria-hidden="true" data-custom-cursor><div ref={dotRef} className="cursor-dot" /><div ref={ringRef} className="cursor-ring" /></div>;
};
