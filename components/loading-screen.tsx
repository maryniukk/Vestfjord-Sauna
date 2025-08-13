"use client";

import React, { useState, useEffect } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

interface SteamParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  angle: number;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [showContent, setShowContent] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [steamParticles, setSteamParticles] = useState<SteamParticle[]>([]);

  // Generate steam particles
  useEffect(() => {
    const particles: SteamParticle[] = [];
    for (let i = 0; i < 35; i++) {
      particles.push({
        id: i,
        x: Math.random() * 100,
        y: 100 + (i % 5) * 15,
        size: (i % 3) + 3,
        opacity: 0.4 + (i % 4) * 0.3,
        speed: 0.5 + (i % 3) * 0.3,
        angle: (i % 360) * (Math.PI / 180),
      });
    }
    setSteamParticles(particles);
  }, []);

  // Animate steam particles
  useEffect(() => {
    if (!showContent) return;

    const interval = setInterval(() => {
      setSteamParticles((prev) =>
        prev.map((particle) => ({
          ...particle,
          y: particle.y - particle.speed,
          x: particle.x + Math.sin(particle.angle) * 0.5,
          opacity: particle.opacity > 0 ? particle.opacity - 0.01 : 0.8,
          angle: particle.angle + 0.02,
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, [showContent]);

  // Reset particles when they go off screen
  useEffect(() => {
    if (!showContent) return;

    const interval = setInterval(() => {
      setSteamParticles((prev) =>
        prev.map((particle) =>
          particle.y < -20
            ? {
                ...particle,
                y: 100 + (particle.id % 5) * 15,
                opacity: 0.4 + (particle.id % 4) * 0.3,
              }
            : particle
        )
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [showContent]);

  useEffect(() => {
    // Simple timer to show content and then fade out
    const timer = setTimeout(() => {
      setShowContent(true);
      setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => {
          onComplete();
        }, 1300);
      }, 2000);
    }, 1300);

    return () => {
      clearTimeout(timer);
    };
  }, [onComplete]);

  if (fadeOut) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-[#141007] via-[#141007] to-[#141007] flex items-center justify-center transition-all duration-800 ease-out opacity-0">
        <div className="text-center">
          <img
            src="/img/logo-vestfjord.png"
            alt="Vestfjord Sauna Logo"
            className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 drop-shadow-2xl"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#141007] via-[#141007] to-[#141007] flex items-center justify-center overflow-hidden">
      {/* Steam effect background */}
      <div className="absolute inset-0 pointer-events-none">
        {steamParticles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-white/20 backdrop-blur-sm"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              transform: `translate(-50%, -50%)`,
            }}
          />
        ))}
      </div>

      {/* Main content container */}
      <div
        className={`relative z-10 text-center transition-all duration-1300 ease-out ${
          showContent ? "opacity-100 blur-none" : "opacity-0 blur-md"
        }`}
      >
        {/* Interactive Logo with rotation and hover effects */}
        <div
          className={`transition-all duration-1300 ease-out cursor-pointer group ${
            showContent
              ? "scale-100 opacity-100 blur-none"
              : "scale-75 opacity-0 blur-md"
          }`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative">
            <img
              src="/img/logo-vestfjord.png"
              alt="Vestfjord Sauna Logo"
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 drop-shadow-2xl transition-all duration-500 group-hover:drop-shadow-3xl mx-auto"
            />
          </div>
        </div>

        {/* Title with enhanced staggered animation */}
        <div
          className={`mt-8 text-center transition-all duration-1300 ease-out delay-400 ${
            showContent
              ? "translate-y-0 opacity-100 blur-none"
              : "translate-y-8 opacity-0 blur-md"
          }`}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-2 transition-all duration-400 hover:text-[#ebb82b] cursor-pointer">
            Vestfjord
          </h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-white/80 transition-all duration-400 hover:text-white cursor-pointer">
            Sauna
          </h2>
        </div>

        {/* Subtitle with enhanced animation */}
        <div
          className={`mt-6 text-center transition-all duration-1300 ease-out delay-600 ${
            showContent
              ? "translate-y-0 opacity-100 blur-none"
              : "translate-y-8 opacity-0 blur-md"
          }`}
        >
          <p className="text-lg sm:text-xl text-white/70 font-medium transition-all duration-400 hover:text-white cursor-pointer">
            Velkommen til badstue
          </p>
        </div>
      </div>
    </div>
  );
}
