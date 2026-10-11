import { RefObject, useEffect, useState } from 'react';

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** One measurement per frame, only while scroll or resize is changing. */
export function useScrollProgress(ref: RefObject<HTMLElement>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const element = ref.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const distance = (rect.height || element.offsetHeight) - window.innerHeight;
      setProgress(distance > 0 ? clamp01(-rect.top / distance) : 0);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref]);

  return progress;
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return reduced;
}

export function useViewportSize() {
  const [size, setSize] = useState(() => ({
    width: typeof window === 'undefined' ? 1200 : window.innerWidth,
    height: typeof window === 'undefined' ? 800 : window.innerHeight,
  }));
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return size;
}

/** Equal leading/trailing gutters, including the gap between all four panels. */
export function railMetrics(viewport: number, panel: number, gap: number, gutter: number, count = 4) {
  const track = count * panel + Math.max(0, count - 1) * gap + 2 * gutter;
  return { track, travel: Math.max(0, track - viewport) };
}

export function nearestRailPanel(progress: number, viewport: number, panel: number, gap: number, gutter: number) {
  const { travel } = railMetrics(viewport, panel, gap, gutter);
  const centre = viewport / 2 + clamp01(progress) * travel;
  return Math.max(0, Math.min(3, Math.round((centre - gutter - panel / 2) / (panel + gap))));
}

/** Screen bounds leave a 12px phone gutter even at the widest point of a spin. */
export function orbitMetrics(width: number, height: number) {
  const mobile = width < 768;
  return {
    mobile,
    tileWidth: mobile ? 88 : 225,
    tileHeight: mobile ? 62 : 142,
    appWidth: mobile ? 64 : 155,
    appHeight: mobile ? 92 : 180,
    radiusX: mobile ? Math.max(40, (width - 24 - 88) / 2) : Math.min(400, (width - 96 - 225) / 2),
    radiusY: mobile ? Math.max(92, Math.min(180, (height - 192) / 2 - 46)) : Math.min(230, (height - 192) / 2 - 90),
  };
}
