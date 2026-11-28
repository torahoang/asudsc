import React from 'react';
import RevealText from '@/components/ui/RevealText';

interface HeroHeadingProps {
  children: React.ReactNode;
  className?: string;
  /** Reveal delay after the loading curtain opens, in ms. */
  delay?: number;
}

/** One hero heading line. It rises out of its mask after the loading curtain (plan/08). */
export default function HeroHeading({ children, className = '', delay = 0 }: HeroHeadingProps) {
  return (
    <RevealText as="h1" delay={delay} className={`heading break-words w-full ${className}`}>
      {children}
    </RevealText>
  );
}
