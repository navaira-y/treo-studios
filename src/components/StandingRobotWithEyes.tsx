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
  const validHeight = parsedHeight !== undefined && parsedHeight > 0 ? parsedHeight : undefined;
  const validWidth = parsedWidth !== undefined && parsedWidth > 0 ? parsedWidth : undefined;

  // Keep the 420 / 705 aspect ratio and give an unsized mascot a safe 340px / 203px footprint.
  // Ignore zero-sized inputs so a missing measurement can never collapse the hero mascot.
  const fallbackHeight = 340;
  const fallbackWidth = 203;
  const computedHeight = Math.max(
    1,
    validHeight ?? (validWidth ? Math.round(validWidth * (705 / 420)) : fallbackHeight),
  );
  const computedWidth = Math.max(
    1,
    validWidth ?? (validHeight ? Math.round(computedHeight * (420 / 705)) : fallbackWidth),
  );

  // Real-time mouse tracking: dark pupils move inside white eye sclera
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Visor eye center in 420x705 space: X ~ 208.5, Y ~ 205
      const faceCenterX = rect.left + rect.width * (208.5 / 420);
      const faceCenterY = rect.top + rect.height * (205 / 705);

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp pupil movement smoothly within the white eye sclera
      const clampedX = Math.max(-4.5, Math.min(4.5, deltaX * 6.5));
      const clampedY = Math.max(-5.5, Math.min(5.5, deltaY * 6));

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
    }, 3800);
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
      {/* Locked Front-Facing Standing Treo Bot (Transparent Background) */}
      <img
        src="/assets/robot/treo-bot-happybox-perfect.png"
        alt="Treo Bot Mascot"
        width={420}
        height={705}
        className="w-full h-full block object-fill select-none pointer-events-none drop-shadow-[0_20px_35px_rgba(1,78,98,0.16)]"
        draggable={false}
      />

      {/* Visor Screen Overlay: 1-to-1 exact 420x705 coordinate space matching treo-bot-avatar.png */}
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
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. BRAND PEACH SMILE: Centered at (208, 245), perfectly placed between visor center and chin */}
          <path
            d={isHappy ? "M 192 240 Q 208 256 224 240" : "M 194 242 Q 208 249 222 242"}
            stroke="#FAAA8C"
            strokeWidth={isHappy ? "3.8" : "3.4"}
            strokeLinecap="round"
            fill="none"
            filter="url(#luminousPeachGlow)"
            style={{
              filter: 'drop-shadow(0 0 4px #FAAA8C) drop-shadow(0 0 8px rgba(250, 170, 140, 0.75))',
            }}
          />

          {/* 2. REAL-STYLE EYES: Centered at (167, 205) and (250, 205) */}
          {isBlinking ? (
            // Natural Blink: Closed warm glowing peach line
            <g stroke="#FAAA8C" strokeWidth="3.4" strokeLinecap="round" filter="url(#luminousPeachGlow)">
              <line x1="151" y1="205" x2="183" y2="205" />
              <line x1="234" y1="205" x2="266" y2="205" />
            </g>
          ) : isHappy ? (
            // Joyful Happy Arcs ^ ^
            <g stroke="#FAAA8C" strokeWidth="3.6" strokeLinecap="round" fill="none" filter="url(#luminousPeachGlow)">
              <path d="M 152 209 Q 167 191 182 209" />
              <path d="M 235 209 Q 250 191 265 209" />
            </g>
          ) : (
            // Real Eyes: Expressive White Oval Sclera (32x40) + Moving Dark Pupils with Catchlights
            <g>
              {/* White Sclera Area: Tall expressive rounded oval */}
              <ellipse cx="167" cy="205" rx="16" ry="20" fill="#FFFFFF" />
              <ellipse cx="250" cy="205" rx="16" ry="20" fill="#FFFFFF" />

              {/* Pupils Group (Moves with mouse cursor inside the white eye area) */}
              <g transform={`translate(${mouseOffset.x}, ${mouseOffset.y})`}>
                {/* Left Pupil (Dark Petrol Blue #012833) */}
                <circle cx="167" cy="205" r="9" fill="#012833" />
                {/* Primary upper-left catchlight */}
                <circle cx="165" cy="203" r="3.2" fill="#FFFFFF" />
                {/* Secondary lower-right catchlight */}
                <circle cx="169.5" cy="207" r="1.4" fill="#FFFFFF" opacity="0.9" />

                {/* Right Pupil (Dark Petrol Blue #012833) */}
                <circle cx="250" cy="205" r="9" fill="#012833" />
                {/* Primary upper-left catchlight */}
                <circle cx="248" cy="203" r="3.2" fill="#FFFFFF" />
                {/* Secondary lower-right catchlight */}
                <circle cx="252.5" cy="207" r="1.4" fill="#FFFFFF" opacity="0.9" />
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
