import React, { useState, useEffect, useRef } from 'react';
import { sounds } from '../utils/sound';

interface StandingRobotWithEyesProps {
  className?: string;
  width?: number | string;
  scale?: number;
}

export const StandingRobotWithEyes: React.FC<StandingRobotWithEyesProps> = ({
  className = '',
  width = 135,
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
      const faceCenterX = rect.left + rect.width * 0.50;
      const faceCenterY = rect.top + rect.height * 0.203;

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp movement smoothly within the OLED screen visor bounds
      const clampedX = Math.max(-7, Math.min(7, deltaX * 8));
      const clampedY = Math.max(-5, Math.min(5, deltaY * 6));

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
      {/* Front-Facing Sleek Standing 3D Robot with Single Center Antenna & Crossed Arms */}
      <img
        src="/assets/robot/treo-bot-sleek-clean.png"
        alt="Sleek Treo Bot Mascot with Single Antenna and Crossed Arms"
        className="w-full h-auto drop-shadow-[0_20px_35px_rgba(1,78,98,0.16)]"
        draggable={false}
      />

      {/* Dynamic Interactive SVG Circular Eyes Symmetrically Overlaying the OLED Visor */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '26.0%',
          top: '11.5%',
          width: '52.0%',
          height: '19.5%',
        }}
      >
        <svg
          viewBox="0 0 100 80"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="eyeGlowLight" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <radialGradient id="pupilCyanGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#80F4FF" />
              <stop offset="60%" stopColor="#00E5FF" />
              <stop offset="100%" stopColor="#0099B8" />
            </radialGradient>
          </defs>

          {/* PEACH BLUSH CHEEKS (#FAAA8C) */}
          <ellipse cx="14" cy="62" rx="7" ry="4" fill="#FAAA8C" opacity="0.85" />
          <ellipse cx="86" cy="62" rx="7" ry="4" fill="#FAAA8C" opacity="0.85" />

          {/* DYNAMIC TRACKING CIRCULAR EYES (MOVES WITH CURSOR) */}
          <g
            style={{
              transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
              transition: 'transform 0.06s ease-out',
            }}
          >
            {isBlinking ? (
              // Blink state (flat glowing lines)
              <g stroke="#00E5FF" strokeWidth="4.5" strokeLinecap="round" filter="url(#eyeGlowLight)">
                <line x1="16" y1="44" x2="40" y2="44" />
                <line x1="60" y1="44" x2="84" y2="44" />
              </g>
            ) : isHappy ? (
              // Happy Arc Eyes ^ ^
              <g stroke="#00E5FF" strokeWidth="4.5" strokeLinecap="round" fill="none" filter="url(#eyeGlowLight)">
                <path d="M 16 50 Q 28 32 40 50" />
                <path d="M 60 50 Q 72 32 84 50" />
              </g>
            ) : (
              // Cute Circular Digital Eyes that track cursor and blink
              <g filter="url(#eyeGlowLight)">
                {/* Left Eye */}
                <circle cx="32" cy="44" r="11" fill="url(#pupilCyanGrad)" />
                <circle cx="28.5" cy="40" r="3.5" fill="#FFFFFF" opacity="0.95" />
                <circle cx="35" cy="48" r="1.6" fill="#FFFFFF" opacity="0.75" />

                {/* Right Eye */}
                <circle cx="68" cy="44" r="11" fill="url(#pupilCyanGrad)" />
                <circle cx="64.5" cy="40" r="3.5" fill="#FFFFFF" opacity="0.95" />
                <circle cx="71" cy="48" r="1.6" fill="#FFFFFF" opacity="0.75" />
              </g>
            )}

            {/* CUTE DIGITAL SMILE */}
            <path
              d="M 44 58 Q 50 64 56 58"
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
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-36 h-3 bg-petrol/20 blur-md rounded-full -z-10" />
    </div>
  );
};
