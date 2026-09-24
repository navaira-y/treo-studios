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

  // Real-time mouse tracking across the entire screen
  // ONLY the dark pupils move inside the white eye area.
  // Smile & Blush cheeks stay firmly anchored in place!
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const faceCenterX = rect.left + rect.width * 0.51;
      const faceCenterY = rect.top + rect.height * 0.29;

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp pupil movement smoothly within the white eye sclera
      const clampedX = Math.max(-5.5, Math.min(5.5, deltaX * 7));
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
      className={`relative inline-block select-none cursor-pointer group transition-transform duration-300 ${className}`}
      style={{
        width,
        transform: `scale(${scale})`,
        transformOrigin: 'bottom center',
      }}
    >
      {/* Front-Facing Standing Treo Bot (Tilted Antenna, Full Ear Pods, Transparent Background) */}
      <img
        src="/assets/robot/treo-bot-happybox-perfect.png"
        alt="Treo Bot Mascot"
        className="w-full h-auto drop-shadow-[0_20px_35px_rgba(1,78,98,0.16)]"
        draggable={false}
      />

      {/* Visor Screen Overlay */}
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
          {/* 1. FIXED PEACH BLUSH CHEEKS (In the right place, does NOT track mouse) */}
          <ellipse cx="14" cy="46" rx="6.5" ry="3.5" fill="#FAAA8C" opacity="0.85" />
          <ellipse cx="86" cy="46" rx="6.5" ry="3.5" fill="#FAAA8C" opacity="0.85" />

          {/* 2. FIXED BRAND PEACH SMILE (Does NOT track mouse, anchored cleanly) */}
          <path
            d={isHappy ? "M 43 45 Q 50 53 57 45" : "M 44 46 Q 50 51 56 46"}
            stroke="#FAAA8C"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />

          {/* 3. REAL-STYLE EYES (White Sclera Area + Tracking Dark Pupils) */}
          {isBlinking ? (
            // Natural Blink (Eyelids closed)
            <g stroke="#FAAA8C" strokeWidth="3" strokeLinecap="round">
              <line x1="22" y1="30" x2="42" y2="30" />
              <line x1="58" y1="30" x2="78" y2="30" />
            </g>
          ) : isHappy ? (
            // Joyful Happy Eyes ^ ^
            <g stroke="#00E5FF" strokeWidth="3.6" strokeLinecap="round" fill="none">
              <path d="M 21 33 Q 32 19 43 33" />
              <path d="M 57 33 Q 68 19 79 33" />
            </g>
          ) : (
            // Real Eyes: White Area + Moving Pupils
            <g>
              {/* White Sclera Area */}
              <ellipse cx="32" cy="30" rx="11" ry="12.5" fill="#FFFFFF" />
              <ellipse cx="68" cy="30" rx="11" ry="12.5" fill="#FFFFFF" />

              {/* Pupils Group (Moves with mouse cursor inside the white eye area) */}
              <g
                style={{
                  transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
                  transition: 'transform 0.05s ease-out',
                }}
              >
                {/* Left Pupil (Dark Petrol) */}
                <circle cx="32" cy="30" r="6.2" fill="#012833" />
                <circle cx="30" cy="28" r="2.2" fill="#FFFFFF" />
                <circle cx="33.5" cy="32" r="1.1" fill="#FFFFFF" opacity="0.75" />

                {/* Right Pupil (Dark Petrol) */}
                <circle cx="68" cy="30" r="6.2" fill="#012833" />
                <circle cx="66" cy="28" r="2.2" fill="#FFFFFF" />
                <circle cx="69.5" cy="32" r="1.1" fill="#FFFFFF" opacity="0.75" />
              </g>
            </g>
          )}
        </svg>
      </div>

      {/* Floor Soft Contact Shadow */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-44 h-3.5 bg-petrol/20 blur-md rounded-full -z-10" />
    </div>
  );
};
