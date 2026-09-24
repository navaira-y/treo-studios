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

  // Real-time mouse tracking: ONLY the dark pupils move inside the white eye area.
  // The luminous peach smile stays firmly anchored in place!
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const faceCenterX = rect.left + rect.width * 0.498;
      const faceCenterY = rect.top + rect.height * 0.291;

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp pupil movement smoothly within the white eye sclera (in 420x705 coordinates)
      const clampedX = Math.max(-4.5, Math.min(4.5, deltaX * 6.5));
      const clampedY = Math.max(-3.5, Math.min(3.5, deltaY * 5));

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

      {/* Visor Screen Overlay: 1-to-1 exact 420x705 coordinate space matching treo-bot-avatar.png */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <svg
          viewBox="0 0 420 705"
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

          {/* 1. FIXED GLOWING BRAND PEACH SMILE: Centered at (209.1, 242.7), exactly matching avatar */}
          <path
            d={isHappy ? "M 195 240 Q 209.1 254 223 240" : "M 196 241 Q 209.1 247.5 222 241"}
            stroke="#FAAA8C"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
            filter="url(#luminousPeachGlow)"
            style={{
              filter: 'drop-shadow(0 0 4px #FAAA8C) drop-shadow(0 0 8px rgba(250, 170, 140, 0.75))',
            }}
          />

          {/* 2. REAL-STYLE EYES: Exactly centered at (167.2, 205.1) and (250.2, 205.1) */}
          {isBlinking ? (
            // Natural Blink: Closed warm glowing peach line
            <g stroke="#FAAA8C" strokeWidth="3" strokeLinecap="round" filter="url(#luminousPeachGlow)">
              <line x1="154" y1="205.1" x2="180" y2="205.1" />
              <line x1="237" y1="205.1" x2="263" y2="205.1" />
            </g>
          ) : isHappy ? (
            // Joyful Happy Arcs ^ ^
            <g stroke="#FAAA8C" strokeWidth="3.2" strokeLinecap="round" fill="none" filter="url(#luminousPeachGlow)">
              <path d="M 154 209 Q 167.2 191 180 209" />
              <path d="M 237 209 Q 250.2 191 263 209" />
            </g>
          ) : (
            // Real Eyes: White Sclera Area + Moving Dark Pupils
            <g>
              {/* White Sclera Area */}
              <ellipse cx="167.2" cy="205.1" rx="13" ry="15" fill="#FFFFFF" />
              <ellipse cx="250.2" cy="205.1" rx="13" ry="15" fill="#FFFFFF" />

              {/* Pupils Group (Moves with mouse cursor inside the white eye area) */}
              <g
                style={{
                  transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
                  transition: 'transform 0.05s ease-out',
                }}
              >
                {/* Left Pupil (Dark Petrol Blue #012833) */}
                <circle cx="167.2" cy="205.1" r="7.2" fill="#012833" />
                <circle cx="165" cy="202.8" r="2.4" fill="#FFFFFF" />
                <circle cx="169" cy="207" r="1.2" fill="#FFFFFF" opacity="0.85" />

                {/* Right Pupil (Dark Petrol Blue #012833) */}
                <circle cx="250.2" cy="205.1" r="7.2" fill="#012833" />
                <circle cx="248" cy="202.8" r="2.4" fill="#FFFFFF" />
                <circle cx="252" cy="207" r="1.2" fill="#FFFFFF" opacity="0.85" />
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
