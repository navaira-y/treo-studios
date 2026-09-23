import React, { useState, useEffect, useRef } from 'react';
import { sounds } from '../utils/sound';

interface StandingRobotWithEyesProps {
  className?: string;
  width?: number | string;
}

export const StandingRobotWithEyes: React.FC<StandingRobotWithEyesProps> = ({
  className = '',
  width = 320,
}) => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Real-time mouse tracking across the entire screen
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const faceCenterX = rect.left + rect.width * 0.46;
      const faceCenterY = rect.top + rect.height * 0.28;

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp movement within the screen area
      const clampedX = Math.max(-9, Math.min(9, deltaX * 11));
      const clampedY = Math.max(-7, Math.min(7, deltaY * 9));

      setMouseOffset({ x: clampedX, y: clampedY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Natural blinking interval like Eilik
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
    setTimeout(() => setIsHappy(false), 1500);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      onMouseEnter={() => sounds.playHover()}
      className={`relative inline-block select-none cursor-pointer group ${className}`}
      style={{ width }}
    >
      {/* Standing Robot 3D Chassis (Transparent Background) */}
      <img
        src="/assets/robot/eilik-standing-bot-cleanface.png"
        alt="Standing Eilik Robot"
        className="w-full h-auto drop-shadow-[0_20px_35px_rgba(1,78,98,0.18)] transition-transform duration-300 group-hover:scale-102"
        draggable={false}
      />

      {/* Custom Drawn Eyes & Face Overlay (Directly on Visor Screen) */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '26.5%',
          top: '17.5%',
          width: '41%',
          height: '21.5%',
        }}
      >
        <svg
          viewBox="0 0 100 65"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="eyeGlowLight" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* PEACH BLUSH CHEEKS (#FAAA8C) */}
          <ellipse cx="14" cy="48" rx="7.5" ry="4.5" fill="#FAAA8C" opacity="0.9" />
          <ellipse cx="86" cy="48" rx="7.5" ry="4.5" fill="#FAAA8C" opacity="0.9" />

          {/* DYNAMIC TRACKING EYES */}
          <g
            style={{
              transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
              transition: 'transform 0.06s ease-out',
            }}
          >
            {isBlinking ? (
              // Blink state (smooth horizontal arcs)
              <g stroke="#00E5FF" strokeWidth="4" strokeLinecap="round" filter="url(#eyeGlowLight)">
                <line x1="24" y1="28" x2="42" y2="28" />
                <line x1="58" y1="28" x2="76" y2="28" />
              </g>
            ) : isHappy ? (
              // Laughing/Happy eyes ^ ^
              <g stroke="#00E5FF" strokeWidth="4.5" strokeLinecap="round" fill="none" filter="url(#eyeGlowLight)">
                <path d="M 22 30 Q 33 14 44 30" />
                <path d="M 56 30 Q 67 14 78 30" />
              </g>
            ) : (
              // Big expressive anime eyes
              <g filter="url(#eyeGlowLight)">
                {/* Left Eye */}
                <ellipse cx="33" cy="27" rx="10.5" ry="13.5" fill="#00E5FF" />
                {/* Left Eye Highlights */}
                <circle cx="30" cy="22" r="4.2" fill="#FFFFFF" />
                <circle cx="36" cy="32" r="2" fill="#FFFFFF" />

                {/* Right Eye */}
                <ellipse cx="67" cy="27" rx="10.5" ry="13.5" fill="#00E5FF" />
                {/* Right Eye Highlights */}
                <circle cx="64" cy="22" r="4.2" fill="#FFFFFF" />
                <circle cx="70" cy="32" r="2" fill="#FFFFFF" />
              </g>
            )}

            {/* CUTE DIGITAL SMILE */}
            <path
              d="M 44 45 Q 50 51 56 45"
              stroke="#00E5FF"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
              filter="url(#eyeGlowLight)"
            />
          </g>
        </svg>
      </div>

      {/* Floor Soft Contact Shadow */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-48 h-4 bg-petrol/20 blur-md rounded-full -z-10" />
    </div>
  );
};
