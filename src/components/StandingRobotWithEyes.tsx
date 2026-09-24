import React, { useState, useEffect, useRef } from 'react';
import { sounds } from '../utils/sound';

interface StandingRobotWithEyesProps {
  className?: string;
  width?: number | string;
  scale?: number;
}

export const StandingRobotWithEyes: React.FC<StandingRobotWithEyesProps> = ({
  className = '',
  width = 180,
  scale = 1,
}) => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Real-time mouse tracking: ONLY the dark pupils move inside the smaller white eye area.
  // The luminous peach smile stays firmly anchored in place!
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const faceCenterX = rect.left + rect.width * 0.475;
      const faceCenterY = rect.top + rect.height * 0.31;

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp pupil movement smoothly within the smaller white eye area
      const clampedX = Math.max(-3.5, Math.min(3.5, deltaX * 5));
      const clampedY = Math.max(-2.5, Math.min(2.5, deltaY * 3.5));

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
      className={`relative inline-block select-none cursor-pointer group transition-transform duration-300 ${className}`}
      style={{
        width,
        transform: `scale(${scale})`,
        transformOrigin: 'bottom center',
      }}
    >
      {/* Locked Front-Facing Standing Treo Bot (Tilted Antenna, Full Ear Pods, Transparent Background) */}
      <img
        src="/assets/robot/treo-bot-happybox-perfect.png"
        alt="Treo Bot Mascot"
        className="w-full h-auto drop-shadow-[0_20px_35px_rgba(1,78,98,0.16)]"
        draggable={false}
      />

      {/* Visor Screen Overlay (Clean, No Blush, Smaller Real Eyes, Luminous Glowy Smile) */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '18.33%',
          top: '19.86%',
          width: '58.33%',
          height: '29.65%',
        }}
      >
        <svg
          viewBox="0 0 100 85"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Multi-tier Luminous Peach Glow Filter */}
            <filter id="luminousPeachGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="3.8" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. FIXED GLOWING BRAND PEACH SMILE (Anchored, luminous OLED warmth, does NOT track mouse) */}
          <path
            d={isHappy ? "M 42 58 Q 50 67 58 58" : "M 43 59 Q 50 64.5 57 59"}
            stroke="#FAAA8C"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
            filter="url(#luminousPeachGlow)"
            style={{
              filter: 'drop-shadow(0 0 4px #FAAA8C) drop-shadow(0 0 8px rgba(250, 170, 140, 0.75))',
            }}
          />

          {/* 2. REAL-STYLE EYES (Smaller Refined White Area + Tracking Dark Pupils) */}
          {isBlinking ? (
            // Natural Blink (Eyelids closed with warm glowing peach line)
            <g stroke="#FAAA8C" strokeWidth="2.8" strokeLinecap="round" filter="url(#luminousPeachGlow)">
              <line x1="25" y1="38" x2="41" y2="38" />
              <line x1="59" y1="38" x2="75" y2="38" />
            </g>
          ) : isHappy ? (
            // Joyful Happy Arcs ^ ^
            <g stroke="#FAAA8C" strokeWidth="3" strokeLinecap="round" fill="none" filter="url(#luminousPeachGlow)">
              <path d="M 25 41 Q 33 29 41 41" />
              <path d="M 59 41 Q 67 29 75 41" />
            </g>
          ) : (
            // Real Eyes: Compact White Sclera Area + Moving Dark Pupils
            <g>
              {/* White Sclera Area (Smaller & Refined) */}
              <ellipse cx="33" cy="38" rx="7.5" ry="9" fill="#FFFFFF" />
              <ellipse cx="67" cy="38" rx="7.5" ry="9" fill="#FFFFFF" />

              {/* Pupils Group (Moves with mouse cursor inside the white eye area) */}
              <g
                style={{
                  transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
                  transition: 'transform 0.05s ease-out',
                }}
              >
                {/* Left Pupil (Dark Petrol Blue #012833) */}
                <circle cx="33" cy="38" r="4.5" fill="#012833" />
                <circle cx="31.8" cy="36.5" r="1.5" fill="#FFFFFF" />
                <circle cx="34.2" cy="39.5" r="0.75" fill="#FFFFFF" opacity="0.85" />

                {/* Right Pupil (Dark Petrol Blue #012833) */}
                <circle cx="67" cy="38" r="4.5" fill="#012833" />
                <circle cx="65.8" cy="36.5" r="1.5" fill="#FFFFFF" />
                <circle cx="68.2" cy="39.5" r="0.75" fill="#FFFFFF" opacity="0.85" />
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
