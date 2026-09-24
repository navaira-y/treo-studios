import React, { useState, useEffect, useRef } from 'react';
import { sounds } from '../utils/sound';

interface StandingRobotWithEyesProps {
  className?: string;
  width?: number | string;
  scale?: number;
}

export const StandingRobotWithEyes: React.FC<StandingRobotWithEyesProps> = ({
  className = '',
  width = 210,
  scale = 1,
}) => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Real-time mouse tracking across the entire screen (ONLY EYES MOVE, SMILE & BLUSH STAY FIXED)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const faceCenterX = rect.left + rect.width * 0.508;
      const faceCenterY = rect.top + rect.height * 0.269;

      const deltaX = (e.clientX - faceCenterX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - faceCenterY) / (window.innerHeight / 2);

      // Clamp movement smoothly within the OLED screen visor bounds
      const clampedX = Math.max(-8, Math.min(8, deltaX * 10));
      const clampedY = Math.max(-5, Math.min(5, deltaY * 7));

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
      {/* Front-Facing Standing 3D Treo Bot (Single Center Antenna, Happy Box Inspired, Long Legs) */}
      <img
        src="/assets/robot/treo-bot-happybox-clean.png"
        alt="Treo Bot Mascot"
        className="w-full h-auto drop-shadow-[0_20px_35px_rgba(1,78,98,0.16)]"
        draggable={false}
      />

      {/* Visor Overlay with Static Fixed Smile/Blush & Dynamic Tracking Circular Eyes */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '29.35%',
          top: '16.78%',
          width: '42.8%',
          height: '20.3%',
        }}
      >
        <svg
          viewBox="0 0 100 75"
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

          {/* 1. FIXED PEACH BLUSH CHEEKS (In the right place, does NOT track mouse) */}
          <ellipse cx="14" cy="54" rx="7.5" ry="4" fill="#FAAA8C" opacity="0.85" />
          <ellipse cx="86" cy="54" rx="7.5" ry="4" fill="#FAAA8C" opacity="0.85" />

          {/* 2. FIXED DIGITAL SMILE (Does NOT track mouse, anchored nicely on face) */}
          <path
            d={isHappy ? "M 41 53 Q 50 63 59 53" : "M 43 54 Q 50 60 57 54"}
            stroke="#00E5FF"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
            filter="url(#eyeGlowLight)"
          />

          {/* 3. DYNAMIC TRACKING CIRCULAR EYES (MOVES WITH CURSOR) */}
          <g
            style={{
              transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
              transition: 'transform 0.06s ease-out',
            }}
          >
            {isBlinking ? (
              // Blink state (flat glowing lines)
              <g stroke="#00E5FF" strokeWidth="4.5" strokeLinecap="round" filter="url(#eyeGlowLight)">
                <line x1="18" y1="34" x2="40" y2="34" />
                <line x1="60" y1="34" x2="82" y2="34" />
              </g>
            ) : isHappy ? (
              // Happy Arc Eyes ^ ^
              <g stroke="#00E5FF" strokeWidth="4.5" strokeLinecap="round" fill="none" filter="url(#eyeGlowLight)">
                <path d="M 18 40 Q 29 24 40 40" />
                <path d="M 60 40 Q 71 24 82 40" />
              </g>
            ) : (
              // Cute Circular Digital Eyes that track cursor and blink
              <g filter="url(#eyeGlowLight)">
                {/* Left Eye */}
                <circle cx="29" cy="34" r="11" fill="url(#pupilCyanGrad)" />
                <circle cx="26" cy="30.5" r="3.5" fill="#FFFFFF" opacity="0.95" />
                <circle cx="32" cy="38" r="1.6" fill="#FFFFFF" opacity="0.75" />

                {/* Right Eye */}
                <circle cx="71" cy="34" r="11" fill="url(#pupilCyanGrad)" />
                <circle cx="68" cy="30.5" r="3.5" fill="#FFFFFF" opacity="0.95" />
                <circle cx="74" cy="38" r="1.6" fill="#FFFFFF" opacity="0.75" />
              </g>
            )}
          </g>
        </svg>
      </div>

      {/* Floor Soft Contact Shadow */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-48 h-3.5 bg-petrol/20 blur-md rounded-full -z-10" />
    </div>
  );
};
