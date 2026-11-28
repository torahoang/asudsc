import React from 'react';
import RevealText from '@/components/ui/RevealText';

interface HeroTextProps {
  children: React.ReactNode;
  /** Reveal delay after the loading curtain opens, in ms. */
  delay?: number;
}

/** The hero tagline. It rises out of its mask after the heading lines (plan/08). */
export default function HeroText({ children, delay = 500 }: HeroTextProps) {
  return (
    <RevealText
      delay={delay}
      maskClassName="mt-2 sm:mt-4"
      className="text-block text-sm sm:text-base md:text-lg lg:text-xl break-words w-full"
    >
      {children}
    </RevealText>
  );
}
