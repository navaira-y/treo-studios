import React, { useEffect, useState, useRef } from 'react';
import { sounds } from '../utils/sound';

interface CuteRobotInteractiveProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showBadge?: boolean;
  interactive?: boolean;
  mode?: 'dev' | 'architect' | 'compliance';
}

export const CuteRobotInteractive: React.FC<CuteRobotInteractiveProps> = ({
  className = '',
  size = 'md',
  showBadge = true,
  interactive = true,
  mode = 'architect',
}) => {
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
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

      // Clamp between -6 and 6 px
      const clampedX = Math.max(-8, Math.min(8, deltaX * 10));
      const clampedY = Math.max(-6, Math.min(6, deltaY * 8));

      setEyeOffset({ x: clampedX, y: clampedY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [interactive]);

  // Periodic blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 4500);
    return () => clearInterval(blinkInterval);
  }, []);

  const handleClick = () => {
    sounds.playClick();
    setIsHappy(true);
    setTimeout(() => setIsHappy(false), 2000);
  };

  // Dimensions based on size
  const sizeMap = {
    sm: { width: 90, height: 110, scale: 0.55 },
    md: { width: 150, height: 180, scale: 0.85 },
    lg: { width: 220, height: 260, scale: 1.1 },
    hero: { width: 320, height: 380, scale: 1.5 },
  };

  const currentSize = sizeMap[size];

  const modeColors = {
    architect: { text: 'ARCHITECT CORE', badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30' },
    dev: { text: 'ENGINEERING MODE', badge: 'bg-blue-500/10 text-blue-400 border-blue-500/30' },
    compliance: { text: 'SECP & FBR SHIELD', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      onMouseEnter={() => {
        setIsHovered(true);
        sounds.playHover();
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative inline-flex flex-col items-center justify-center select-none cursor-pointer group ${className}`}
      style={{ width: currentSize.width }}
    >
      {/* Floating SVG Animated Cute Blue Robot Mascot */}
      <div className={`relative transition-transform duration-500 ease-out ${isHovered ? 'scale-105 -translate-y-2' : 'animate-float'}`}>
        
        {/* Ambient Propulsion Glow */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-28 h-6 bg-cyan-400/30 blur-xl rounded-full animate-pulse-glow" />

        <svg
          viewBox="0 0 200 240"
          className="w-full h-auto drop-shadow-[0_15px_30px_rgba(0,180,255,0.3)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* DEFINITIONS & GRADIENTS */}
          <defs>
            <linearGradient id="bodyBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="45%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
            <linearGradient id="bodyWhite" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
            <linearGradient id="visorGlass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="80%" stopColor="#020617" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>
            <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* ANTENNAE */}
          <g>
            {/* Left Antenna */}
            <line x1="65" y1="52" x2="48" y2="24" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
            <circle cx="46" cy="20" r="7" fill="#00D2FF" filter="url(#cyanGlow)" />
            <circle cx="46" cy="20" r="3" fill="#FFFFFF" />

            {/* Right Antenna */}
            <line x1="135" y1="52" x2="152" y2="24" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
            <circle cx="154" cy="20" r="7" fill="#00D2FF" filter="url(#cyanGlow)" />
            <circle cx="154" cy="20" r="3" fill="#FFFFFF" />
          </g>

          {/* HEAD CHASSIS (Electric Blue) */}
          <rect
            x="36"
            y="38"
            width="128"
            height="100"
            rx="46"
            fill="url(#bodyBlue)"
            stroke="#7DD3FC"
            strokeWidth="2.5"
          />

          {/* EAR PODS */}
          <rect x="26" y="68" width="16" height="40" rx="8" fill="url(#bodyWhite)" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="158" y="68" width="16" height="40" rx="8" fill="url(#bodyWhite)" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="34" cy="88" r="4" fill="#00D2FF" filter="url(#cyanGlow)" />
          <circle cx="166" cy="88" r="4" fill="#00D2FF" filter="url(#cyanGlow)" />

          {/* VISOR FACE SCREEN (Obsidian Gloss) */}
          <rect
            x="48"
            y="48"
            width="104"
            height="78"
            rx="34"
            fill="url(#visorGlass)"
            stroke="#1E293B"
            strokeWidth="2"
          />

          {/* VISOR GLASS REFLECTION / SPECULAR HIGHLIGHT */}
          <path
            d="M 54 62 C 60 54, 85 52, 105 52 C 75 56, 56 68, 54 62 Z"
            fill="rgba(255, 255, 255, 0.25)"
          />

          {/* EYE & MOUTH CONTAINER (Dynamic Eye Tracking) */}
          <g
            style={{
              transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
              transition: 'transform 0.08s ease-out',
            }}
          >
            {/* EYES */}
            {isBlinking ? (
              // Blink state (horizontal lines)
              <g stroke="#00F0FF" strokeWidth="4" strokeLinecap="round" filter="url(#cyanGlow)">
                <line x1="70" y1="84" x2="88" y2="84" />
                <line x1="112" y1="84" x2="130" y2="84" />
              </g>
            ) : isHappy ? (
              // Happy Arc Eyes ^ ^
              <g stroke="#00F0FF" strokeWidth="4.5" strokeLinecap="round" fill="none" filter="url(#cyanGlow)">
                <path d="M 68 87 Q 79 72 90 87" />
                <path d="M 110 87 Q 121 72 132 87" />
              </g>
            ) : (
              // Standard Cute Happy Arc Eyes
              <g stroke="#00F0FF" strokeWidth="4.5" strokeLinecap="round" fill="none" filter="url(#cyanGlow)">
                <path d="M 69 86 Q 79 74 89 86" />
                <path d="M 111 86 Q 121 74 131 86" />
                <circle cx="79" cy="80" r="1.5" fill="#FFFFFF" />
                <circle cx="121" cy="80" r="1.5" fill="#FFFFFF" />
              </g>
            )}

            {/* CUTE DIGITAL SMILE */}
            <path
              d="M 92 100 Q 100 108 108 100"
              stroke="#00F0FF"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#cyanGlow)"
            />
          </g>

          {/* NECK JOINT */}
          <rect x="88" y="136" width="24" height="10" rx="3" fill="#334155" />
          <line x1="92" y1="140" x2="108" y2="140" stroke="#00D2FF" strokeWidth="2" />

          {/* TORSO / BODY (White Ceramic & Blue Chest Plate) */}
          <path
            d="M 60 144 C 55 160, 52 195, 75 210 C 85 216, 115 216, 125 210 C 148 195, 145 160, 140 144 Z"
            fill="url(#bodyWhite)"
            stroke="#CBD5E1"
            strokeWidth="2"
          />

          {/* CHEST PLATE (Cobalt & Treo Branding) */}
          <path
            d="M 72 152 C 72 152, 90 156, 100 156 C 110 156, 128 152, 128 152 C 128 175, 120 196, 100 196 C 80 196, 72 175, 72 152 Z"
            fill="url(#bodyBlue)"
          />

          {/* CHEST BADGE / LOGO */}
          <text
            x="100"
            y="173"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontWeight="bold"
            letterSpacing="1.2"
            fontFamily="Syne, sans-serif"
          >
            TREO
          </text>
          <text
            x="100"
            y="183"
            textAnchor="middle"
            fill="#BAE6FD"
            fontSize="5.5"
            letterSpacing="0.8"
            fontFamily="JetBrains Mono, monospace"
          >
            SYSTEMS
          </text>

          {/* FLOATING MAGNETIC HANDS */}
          {/* Left Hand */}
          <g className={`transition-transform duration-300 ${isHovered ? '-translate-y-2 -translate-x-1' : ''}`}>
            <ellipse cx="44" cy="172" rx="12" ry="16" fill="url(#bodyBlue)" stroke="#7DD3FC" strokeWidth="1.5" />
            <circle cx="44" cy="178" r="4" fill="#00D2FF" filter="url(#cyanGlow)" />
          </g>

          {/* Right Hand (Waving when hovered or default) */}
          <g className={`transition-transform duration-300 origin-bottom ${isHovered ? 'rotate-12 -translate-y-3' : ''}`}>
            <ellipse cx="156" cy="172" rx="12" ry="16" fill="url(#bodyBlue)" stroke="#7DD3FC" strokeWidth="1.5" />
            <circle cx="156" cy="178" r="4" fill="#00D2FF" filter="url(#cyanGlow)" />
          </g>

          {/* PROPULSION THRUSTER RING */}
          <ellipse cx="100" cy="216" rx="28" ry="6" fill="#0284C7" />
          <ellipse cx="100" cy="217" rx="20" ry="4" fill="#00F0FF" filter="url(#cyanGlow)" />
          <ellipse cx="100" cy="217" rx="10" ry="2" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Dynamic Status Telemetry Badge */}
      {showBadge && (
        <div className="mt-3 text-center">
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono tracking-wider uppercase transition-colors ${modeColors[mode].badge}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>{isHappy ? 'TREO ONLINE ✨' : modeColors[mode].text}</span>
          </div>
          {isHovered && (
            <p className="text-[11px] text-cyan-300 mt-1 font-mono transition-opacity animate-pulse">
              Click to activate protocol
            </p>
          )}
        </div>
      )}
    </div>
  );
};
