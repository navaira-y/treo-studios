import React, { useState, useEffect, useRef } from 'react';
import { sounds } from '../utils/sound';

interface StandingRobotWithEyesProps {
  className?: string;
  width?: number | string;
  scale?: number;
}

export const StandingRobotWithEyes: React.FC<StandingRobotWithEyesProps> = ({
  className = '',
  width = 145,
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
      const faceCenterX = rect.left + rect.width * 0.51;
      const faceCenterY = rect.top + rect.height * 0.29;

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp pupil movement smoothly within the smaller white eye area
      const clampedX = Math.max(-4, Math.min(4, deltaX * 5.5));
      const clampedY = Math.max(-3, Math.min(3, deltaY * 4));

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
          left: '19.44%',
          top: '18.44%',
          width: '63.06%',
          height: '21.13%',
        }}
      >
        <svg
          viewBox="0 0 100 66"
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
            d={isHappy ? "M 42 45 Q 50 54 58 45" : "M 43 46 Q 50 51.5 57 46"}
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
              <line x1="24" y1="30" x2="40" y2="30" />
              <line x1="60" y1="30" x2="76" y2="30" />
            </g>
          ) : isHappy ? (
            // Joyful Happy Arcs ^ ^
            <g stroke="#FAAA8C" strokeWidth="3" strokeLinecap="round" fill="none" filter="url(#luminousPeachGlow)">
              <path d="M 24 33 Q 32 21 40 33" />
              <path d="M 60 33 Q 68 21 76 33" />
            </g>
          ) : (
            // Real Eyes: Compact White Sclera Area + Moving Dark Pupils
            <g>
              {/* White Sclera Area (Smaller & Refined) */}
              <ellipse cx="32" cy="30" rx="8" ry="9.5" fill="#FFFFFF" />
              <ellipse cx="68" cy="30" rx="8" ry="9.5" fill="#FFFFFF" />

              {/* Pupils Group (Moves with mouse cursor inside the white eye area) */}
              <g
                style={{
                  transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
                  transition: 'transform 0.05s ease-out',
                }}
              >
                {/* Left Pupil (Dark Petrol Blue #012833) */}
                <circle cx="32" cy="30" r="4.8" fill="#012833" />
                <circle cx="30.6" cy="28.4" r="1.6" fill="#FFFFFF" />
                <circle cx="33.2" cy="31.6" r="0.8" fill="#FFFFFF" opacity="0.85" />

                {/* Right Pupil (Dark Petrol Blue #012833) */}
                <circle cx="68" cy="30" r="4.8" fill="#012833" />
                <circle cx="66.6" cy="28.4" r="1.6" fill="#FFFFFF" />
                <circle cx="69.2" cy="31.6" r="0.8" fill="#FFFFFF" opacity="0.85" />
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
