import React from 'react';

interface HeroHeadingProps {
  children: React.ReactNode;
  className?: string;
}

// The mask + transform markup is the hook for the slide-up reveal (plan/08-loading-overlay.md).
export default function HeroHeading({ children, className = '' }: HeroHeadingProps) {
  return (
    <div className="mask overflow-hidden">
      <h1
        style={{
          transform: 'translate3d(0px, 0%, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)',
          transformStyle: 'preserve-3d',
        }}
        className={`heading break-words w-full ${className}`}
      >
        {children}
      </h1>
    </div>
  );
}
