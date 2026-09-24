import React, { useState, useEffect, useRef } from 'react';
import { sounds } from '../utils/sound';

interface StandingRobotWithEyesProps {
  className?: string;
  width?: number | string;
  scale?: number;
}

export const StandingRobotWithEyes: React.FC<StandingRobotWithEyesProps> = ({
  className = '',
  width = 160,
  scale = 1,
}) => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Real-time mouse tracking: ONLY the dark pupils move inside the white eye area.
  // The glowing peach smile stays firmly anchored in place!
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const faceCenterX = rect.left + rect.width * 0.51;
      const faceCenterY = rect.top + rect.height * 0.29;

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp pupil movement smoothly within the white eye sclera
      const clampedX = Math.max(-4.5, Math.min(4.5, deltaX * 6));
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
      {/* Front-Facing Standing Treo Bot (Tilted Antenna, Full Ear Pods, Clean Transparent Background) */}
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
          <defs>
            {/* Luminous Warm Peach Smile Glow */}
            <filter id="peachSmileGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="1.6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* 1. FIXED GLOWING BRAND PEACH SMILE (Anchored, does NOT track mouse) */}
          <path
            d={isHappy ? "M 42 45 Q 50 54 58 45" : "M 44 46 Q 50 51.5 56 46"}
            stroke="#FAAA8C"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            filter="url(#peachSmileGlow)"
          />

          {/* 2. REAL-STYLE EYES (Proportionately Smaller White Sclera + Tracking Dark Pupils) */}
          {isBlinking ? (
            // Natural Blink (Eyelids closed with warm peach line)
            <g stroke="#FAAA8C" strokeWidth="2.8" strokeLinecap="round" filter="url(#peachSmileGlow)">
              <line x1="23" y1="30" x2="41" y2="30" />
              <line x1="59" y1="30" x2="77" y2="30" />
            </g>
          ) : isHappy ? (
            // Joyful Happy Eyes ^ ^
            <g stroke="#FAAA8C" strokeWidth="3.2" strokeLinecap="round" fill="none" filter="url(#peachSmileGlow)">
              <path d="M 23 33 Q 32 20 41 33" />
              <path d="M 59 33 Q 68 20 77 33" />
            </g>
          ) : (
            // Real Eyes: White Area + Moving Dark Pupils
            <g>
              {/* White Sclera Area (Slightly Smaller & Refined) */}
              <ellipse cx="32" cy="30" rx="9" ry="10.5" fill="#FFFFFF" />
              <ellipse cx="68" cy="30" rx="9" ry="10.5" fill="#FFFFFF" />

              {/* Pupils Group (Moves with mouse cursor inside the white eye area) */}
              <g
                style={{
                  transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
                  transition: 'transform 0.05s ease-out',
                }}
              >
                {/* Left Pupil (Dark Petrol Blue #012833) */}
                <circle cx="32" cy="30" r="5.2" fill="#012833" />
                <circle cx="30.5" cy="28.2" r="1.8" fill="#FFFFFF" />
                <circle cx="33.2" cy="31.8" r="0.9" fill="#FFFFFF" opacity="0.8" />

                {/* Right Pupil (Dark Petrol Blue #012833) */}
                <circle cx="68" cy="30" r="5.2" fill="#012833" />
                <circle cx="66.5" cy="28.2" r="1.8" fill="#FFFFFF" />
                <circle cx="69.2" cy="31.8" r="0.9" fill="#FFFFFF" opacity="0.8" />
              </g>
            </g>
          )}
        </svg>
      </div>

      {/* Floor Soft Contact Shadow */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-40 h-3 bg-petrol/20 blur-md rounded-full -z-10" />
    </div>
  );
};
