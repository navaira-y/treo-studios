import React, { useEffect, useState, useRef } from 'react';
import { sounds } from '../utils/sound';

interface CuteRobotInteractiveProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

export const CuteRobotInteractive: React.FC<CuteRobotInteractiveProps> = ({
  className = '',
  size = 'md',
  interactive = true,
}) => {
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWiggling, setIsWiggling] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tracking for eyes
  useEffect(() => {
    if (!interactive) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - centerY) / (window.innerHeight / 2);

      const clampedX = Math.max(-6, Math.min(6, deltaX * 8));
      const clampedY = Math.max(-5, Math.min(5, deltaY * 6));

      setEyeOffset({ x: clampedX, y: clampedY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [interactive]);

  // Periodic blinking like Eilik
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  const handleClick = () => {
    sounds.playClick();
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 900);
  };

  const dimensions = {
    sm: { width: 100, height: 110 },
    md: { width: 170, height: 190 },
    lg: { width: 240, height: 270 },
  }[size];

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      onMouseEnter={() => sounds.playHover()}
      className={`relative inline-flex flex-col items-center justify-center select-none cursor-pointer group ${className}`}
      style={{ width: dimensions.width }}
    >
      {/* Fluffy Eilik-style Chubby Blue Bot */}
      <div
        className={`relative transition-transform duration-300 ${
          isWiggling ? 'scale-110 -rotate-3' : 'hover:scale-105'
        }`}
      >
        <svg
          viewBox="0 0 200 220"
          className="w-full h-auto drop-shadow-[0_12px_24px_rgba(1,78,98,0.35)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* DEFINITIONS */}
          <defs>
            <filter id="eyeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* CHUBBY ARMS */}
          {/* Left Arm */}
          <ellipse cx="44" cy="142" rx="14" ry="24" fill="#A8D5E5" />
          <ellipse cx="40" cy="148" rx="8" ry="16" fill="#014E62" />

          {/* Right Arm */}
          <ellipse cx="156" cy="142" rx="14" ry="24" fill="#A8D5E5" />
          <ellipse cx="160" cy="148" rx="8" ry="16" fill="#014E62" />

          {/* CHUBBY BODY */}
          <ellipse cx="100" cy="155" rx="52" ry="46" fill="#BFDFEC" />
          {/* Belly highlight */}
          <ellipse cx="100" cy="152" rx="42" ry="36" fill="#D3EAF3" />
          
          {/* Speaker grill dots on belly like Eilik */}
          <circle cx="100" cy="158" r="2" fill="#014E62" opacity="0.6" />
          <circle cx="94" cy="158" r="1.5" fill="#014E62" opacity="0.6" />
          <circle cx="106" cy="158" r="1.5" fill="#014E62" opacity="0.6" />
          <circle cx="97" cy="163" r="1.5" fill="#014E62" opacity="0.6" />
          <circle cx="103" cy="163" r="1.5" fill="#014E62" opacity="0.6" />

          {/* CHUBBY LEGS / SITTING FEET */}
          {/* Left Foot */}
          <ellipse cx="70" cy="195" rx="18" ry="12" fill="#A8D5E5" />
          <ellipse cx="70" cy="195" rx="12" ry="7" fill="#014E62" />

          {/* Right Foot */}
          <ellipse cx="130" cy="195" rx="18" ry="12" fill="#A8D5E5" />
          <ellipse cx="130" cy="195" rx="12" ry="7" fill="#014E62" />

          {/* ROUND CHUBBY HEAD */}
          <circle cx="100" cy="74" r="58" fill="#BFDFEC" />
          
          {/* Head soft contour */}
          <ellipse cx="100" cy="40" rx="34" ry="14" fill="#D3EAF3" opacity="0.7" />

          {/* OLED FACE SCREEN (Glossy curved black) */}
          <ellipse cx="100" cy="75" rx="42" ry="34" fill="#0A0F14" />
          <ellipse cx="100" cy="75" rx="40" ry="32" fill="#05080C" />

          {/* OLED Screen Glare */}
          <path
            d="M 68 56 C 80 50, 110 50, 128 56 C 105 53, 85 54, 68 56 Z"
            fill="#FFFFFF"
            opacity="0.25"
          />

          {/* PEACH BLUSH CHEEKS (#FAAA8C) */}
          <ellipse cx="74" cy="85" rx="7" ry="4" fill="#FAAA8C" />
          <ellipse cx="126" cy="85" rx="7" ry="4" fill="#FAAA8C" />

          {/* EXPRESSIVE EYES & MOUTH WITH MOUSE TRACKING */}
          <g
            style={{
              transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
              transition: 'transform 0.08s ease-out',
            }}
          >
            {isBlinking ? (
              // Blink line
              <g stroke="#38BDF8" strokeWidth="3" strokeLinecap="round">
                <line x1="76" y1="73" x2="90" y2="73" />
                <line x1="110" y1="73" x2="124" y2="73" />
              </g>
            ) : (
              // Big cute anime Eilik eyes
              <g filter="url(#eyeGlow)">
                {/* Left Eye */}
                <ellipse cx="83" cy="71" rx="9" ry="11" fill="#38BDF8" />
                <circle cx="81" cy="67" r="3.5" fill="#FFFFFF" />
                <circle cx="86" cy="75" r="1.5" fill="#FFFFFF" />

                {/* Right Eye */}
                <ellipse cx="117" cy="71" rx="9" ry="11" fill="#38BDF8" />
                <circle cx="115" cy="67" r="3.5" fill="#FFFFFF" />
                <circle cx="120" cy="75" r="1.5" fill="#FFFFFF" />
              </g>
            )}

            {/* Cute Happy Digital Smile */}
            <path
              d="M 94 82 Q 100 87 106 82"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#eyeGlow)"
            />
          </g>
        </svg>
      </div>

      <div className="mt-2 text-center">
        <span className="text-[11px] font-mono text-peach font-semibold tracking-wider">
          TREO BOT
        </span>
      </div>
    </div>
  );
};
