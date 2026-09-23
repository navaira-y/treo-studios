import React, { useState, useEffect, useRef } from 'react';
import { sounds } from '../utils/sound';

interface StandingRobotWithEyesProps {
  className?: string;
  width?: number | string;
  scale?: number;
}

export const StandingRobotWithEyes: React.FC<StandingRobotWithEyesProps> = ({
  className = '',
  width = 320,
  scale = 1,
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
      const faceCenterX = rect.left + rect.width * 0.5;
      const faceCenterY = rect.top + rect.height * 0.28;

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp movement within screen visor
      const clampedX = Math.max(-8, Math.min(8, deltaX * 10));
      const clampedY = Math.max(-6, Math.min(6, deltaY * 8));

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
    setTimeout(() => setIsHappy(false), 1500);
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
      {/* Front-Facing Standing 3D Robot (Transparent Background) */}
      <img
        src="/assets/robot/eilik-front-bot-cleanface.png"
        alt="Standing Eilik Robot Facing Camera"
        className="w-full h-auto drop-shadow-[0_20px_40px_rgba(1,78,98,0.18)]"
        draggable={false}
      />

      {/* Custom Drawn Eyes & Face Overlay Symmetrically Centered Over Visor */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '28.5%',
          top: '16.5%',
          width: '43%',
          height: '22%',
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

          {/* DYNAMIC TRACKING EYES (MOVES WITH CURSOR) */}
          <g
            style={{
              transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
              transition: 'transform 0.05s ease-out',
            }}
          >
            {isBlinking ? (
              // Blink state
              <g stroke="#00E5FF" strokeWidth="4" strokeLinecap="round" filter="url(#eyeGlowLight)">
                <line x1="22" y1="28" x2="40" y2="28" />
                <line x1="60" y1="28" x2="78" y2="28" />
              </g>
            ) : isHappy ? (
              // Happy Arc Eyes ^ ^
              <g stroke="#00E5FF" strokeWidth="4.5" strokeLinecap="round" fill="none" filter="url(#eyeGlowLight)">
                <path d="M 20 30 Q 31 14 42 30" />
                <path d="M 58 30 Q 69 14 80 30" />
              </g>
            ) : (
              // Big cute anime Eilik digital eyes
              <g filter="url(#eyeGlowLight)">
                {/* Left Eye */}
                <ellipse cx="31" cy="27" rx="10.5" ry="13.5" fill="#00E5FF" />
                <circle cx="28" cy="22" r="4.2" fill="#FFFFFF" />
                <circle cx="34" cy="32" r="2" fill="#FFFFFF" />

                {/* Right Eye */}
                <ellipse cx="69" cy="27" rx="10.5" ry="13.5" fill="#00E5FF" />
                <circle cx="66" cy="22" r="4.2" fill="#FFFFFF" />
                <circle cx="72" cy="32" r="2" fill="#FFFFFF" />
              </g>
            )}

            {/* CUTE DIGITAL SMILE */}
            <path
              d="M 44 46 Q 50 52 56 46"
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
