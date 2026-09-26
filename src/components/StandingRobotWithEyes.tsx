import React, { useState, useEffect, useRef } from 'react';
import { sounds } from '../utils/sound';

interface StandingRobotWithEyesProps {
  className?: string;
  width?: number | string;
  height?: number | string;
  scale?: number;
}

export const StandingRobotWithEyes: React.FC<StandingRobotWithEyesProps> = ({
  className = '',
  width,
  height,
  scale = 1,
}) => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Exact numeric pixel calculation ensuring 420 / 705 aspect ratio lock
  const parseDimension = (val?: number | string): number | undefined => {
    if (typeof val === 'number') return val;
    if (typeof val === 'string') {
      const parsed = parseFloat(val);
      return isNaN(parsed) ? undefined : parsed;
    }
    return undefined;
  };

  const parsedHeight = parseDimension(height);
  const parsedWidth = parseDimension(width);

  // If height is provided, width is calculated from 420/705; if width is provided, height is calculated
  const computedHeight = parsedHeight ?? (parsedWidth ? Math.round(parsedWidth * (705 / 420)) : 302);
  const computedWidth = parsedWidth ?? Math.round(computedHeight * (420 / 705));

  // Real-time mouse tracking: dark pupils move inside white eye sclera
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Visor center coordinates in 420x705 coordinate space: X ~ 200, Y ~ 244.5
      const faceCenterX = rect.left + rect.width * (200 / 420);
      const faceCenterY = rect.top + rect.height * (244.5 / 705);

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp pupil movement smoothly within the white eye sclera
      const clampedX = Math.max(-5, Math.min(5, deltaX * 7));
      const clampedY = Math.max(-4, Math.min(4, deltaY * 5));

      setMouseOffset({ x: clampedX, y: clampedY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Periodic natural blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 160);
    }, 3600);
    return () => clearInterval(blinkInterval);
  }, []);

  const handleClick = () => {
    sounds.playClick();
    setIsHappy(true);
    setTimeout(() => setIsHappy(false), 1600);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      onMouseEnter={() => sounds.playHover()}
      className={`relative inline-block select-none cursor-pointer group pointer-events-auto ${className}`}
      style={{
        width: `${computedWidth}px`,
        height: `${computedHeight}px`,
        aspectRatio: '420 / 705',
        transform: `scale(${scale})`,
        transformOrigin: 'bottom center',
        willChange: 'transform',
      }}
    >
      {/* Locked Front-Facing Standing Treo Bot (Tilted Antenna, Full Ear Pods, Transparent Background) */}
      <img
        src="/assets/robot/treo-bot-happybox-perfect.png"
        alt="Treo Bot Mascot"
        width={420}
        height={705}
        className="w-full h-full block object-fill select-none pointer-events-none drop-shadow-[0_20px_35px_rgba(1,78,98,0.16)]"
        draggable={false}
      />

      {/* Visor Screen Overlay: 1-to-1 exact 420x705 coordinate space matching treo-bot-happybox-perfect.png */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <svg
          viewBox="0 0 420 705"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Multi-tier Luminous Peach Glow Filter */}
            <filter id="luminousPeachGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="5.0" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. FIXED GLOWING BRAND PEACH SMILE: Centered at (200, 272), below eyes */}
          <path
            d={isHappy ? "M 185 268 Q 200 282 215 268" : "M 186 270 Q 200 277 214 270"}
            stroke="#FAAA8C"
            strokeWidth="3.4"
            strokeLinecap="round"
            fill="none"
            filter="url(#luminousPeachGlow)"
            style={{
              filter: 'drop-shadow(0 0 4px #FAAA8C) drop-shadow(0 0 8px rgba(250, 170, 140, 0.75))',
            }}
          />

          {/* 2. REAL-STYLE EYES: Centered at (160, 232) and (240, 232) */}
          {isBlinking ? (
            // Natural Blink: Closed warm glowing peach line
            <g stroke="#FAAA8C" strokeWidth="3.2" strokeLinecap="round" filter="url(#luminousPeachGlow)">
              <line x1="146" y1="232" x2="174" y2="232" />
              <line x1="226" y1="232" x2="254" y2="232" />
            </g>
          ) : isHappy ? (
            // Joyful Happy Arcs ^ ^
            <g stroke="#FAAA8C" strokeWidth="3.4" strokeLinecap="round" fill="none" filter="url(#luminousPeachGlow)">
              <path d="M 146 236 Q 160 216 174 236" />
              <path d="M 226 236 Q 240 216 254 236" />
            </g>
          ) : (
            // Real Eyes: White Sclera Area + Moving Dark Pupils
            <g>
              {/* White Sclera Area */}
              <ellipse cx="160" cy="232" rx="14" ry="16" fill="#FFFFFF" />
              <ellipse cx="240" cy="232" rx="14" ry="16" fill="#FFFFFF" />

              {/* Pupils Group (Moves with mouse cursor inside the white eye area) */}
              <g transform={`translate(${mouseOffset.x}, ${mouseOffset.y})`}>
                {/* Left Pupil (Dark Petrol Blue #012833) */}
                <circle cx="160" cy="232" r="7.6" fill="#012833" />
                <circle cx="157.5" cy="229.5" r="2.5" fill="#FFFFFF" />
                <circle cx="162" cy="234" r="1.2" fill="#FFFFFF" opacity="0.85" />

                {/* Right Pupil (Dark Petrol Blue #012833) */}
                <circle cx="240" cy="232" r="7.6" fill="#012833" />
                <circle cx="237.5" cy="229.5" r="2.5" fill="#FFFFFF" />
                <circle cx="242" cy="234" r="1.2" fill="#FFFFFF" opacity="0.85" />
              </g>
            </g>
          )}
        </svg>
      </div>

      {/* Floor Soft Contact Shadow */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-36 h-3 bg-petrol/20 blur-md rounded-full -z-10" />
    </div>
  );
};
