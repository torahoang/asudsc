import React from 'react';

interface HeroTextProps {
  children: React.ReactNode;
}

// The mask + transform markup is the hook for the slide-up reveal (plan/08-loading-overlay.md).
export default function HeroText({ children }: HeroTextProps) {
  return (
    <div className="mask overflow-hidden mt-2 sm:mt-4">
      <div
        style={{
          transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)',
          transformStyle: 'preserve-3d',
        }}
        className="text-block text-sm sm:text-base md:text-lg lg:text-xl break-words w-full"
      >
        {children}
      </div>
    </div>
  );
}
