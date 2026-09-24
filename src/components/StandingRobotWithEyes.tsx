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
      const faceCenterX = rect.left + rect.width * 0.493;
      const faceCenterY = rect.top + rect.height * 0.305;

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp pupil movement smoothly within the white eye sclera
      const clampedX = Math.max(-5, Math.min(5, deltaX * 6.5));
      const clampedY = Math.max(-3.5, Math.min(3.5, deltaY * 4.5));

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

      {/* Visor Screen Overlay (Calibrated OLED Position, Below Gloss Reflection, Glowy Smile) */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '22.62%',
          top: '19.86%',
          width: '53.33%',
          height: '21.28%',
        }}
      >
        <svg
          viewBox="0 0 224 150"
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

          {/* 1. FIXED GLOWING BRAND PEACH SMILE (Anchored, luminous OLED warmth, does NOT track mouse) */}
          <path
            d={isHappy ? "M 92 110 Q 112 130 132 110" : "M 94 112 Q 112 126 130 112"}
            stroke="#FAAA8C"
            strokeWidth="3.8"
            strokeLinecap="round"
            fill="none"
            filter="url(#luminousPeachGlow)"
            style={{
              filter: 'drop-shadow(0 0 4px #FAAA8C) drop-shadow(0 0 8px rgba(250, 170, 140, 0.75))',
            }}
          />

          {/* 2. REAL-STYLE EXPRESSIVE EYES (White Sclera Area + Tracking Dark Pupils) */}
          {isBlinking ? (
            // Natural Blink (Eyelids closed with warm glowing peach line)
            <g stroke="#FAAA8C" strokeWidth="3.2" strokeLinecap="round" filter="url(#luminousPeachGlow)">
              <line x1="57" y1="74" x2="85" y2="74" />
              <line x1="138" y1="74" x2="166" y2="74" />
            </g>
          ) : isHappy ? (
            // Joyful Happy Arcs ^ ^
            <g stroke="#FAAA8C" strokeWidth="3.4" strokeLinecap="round" fill="none" filter="url(#luminousPeachGlow)">
              <path d="M 57 80 Q 71 58 85 80" />
              <path d="M 138 80 Q 152 58 166 80" />
            </g>
          ) : (
            // Real Eyes: White Sclera Area + Moving Dark Pupils
            <g>
              {/* White Sclera Area */}
              <ellipse cx="71" cy="74" rx="14" ry="17" fill="#FFFFFF" />
              <ellipse cx="152" cy="74" rx="14" ry="17" fill="#FFFFFF" />

              {/* Pupils Group (Moves with mouse cursor inside the white eye area) */}
              <g
                style={{
                  transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
                  transition: 'transform 0.05s ease-out',
                }}
              >
                {/* Left Pupil (Dark Petrol Blue #012833) */}
                <circle cx="71" cy="74" r="8" fill="#012833" />
                <circle cx="68.2" cy="71.2" r="2.8" fill="#FFFFFF" />
                <circle cx="73" cy="76" r="1.2" fill="#FFFFFF" opacity="0.85" />

                {/* Right Pupil (Dark Petrol Blue #012833) */}
                <circle cx="152" cy="74" r="8" fill="#012833" />
                <circle cx="149.2" cy="71.2" r="2.8" fill="#FFFFFF" />
                <circle cx="154" cy="76" r="1.2" fill="#FFFFFF" opacity="0.85" />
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
