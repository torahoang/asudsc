'use client';

import { motion } from 'motion/react';
import { usePageReady } from '@/components/layout/PageReady/usePageReady';
import { EASE_OUT_CUBIC } from '@/components/layout/PageLoadOverlay/timings';
import { cn } from '@/lib/utils';

const tags = { h1: motion.h1, h2: motion.h2, p: motion.p, div: motion.div };

type RevealTextProps = {
  as?: keyof typeof tags;
  /** Wait after the page is ready, in ms (Webflow hero: 0 / 200 / 500). */
  delay?: number;
  /** Slide duration in ms (Webflow hero: 1200, "Our Events" heading: 500). */
  duration?: number;
  className?: string;
  /** Classes for the overflow-hidden mask around the text. */
  maskClassName?: string;
  children: React.ReactNode;
};

/**
 * Text that slides up out of a mask and un-skews, Webflow style: translateY(120%) skewY(4deg) → 0.
 * Starts when usePageReady() is true, so it runs after the loading curtain. globals.css shows the
 * text without the animation under reduced motion, without JavaScript, or if hydration fails.
 */
export default function RevealText({
  as = 'div',
  delay = 0,
  duration = 1200,
  className,
  maskClassName,
  children,
}: RevealTextProps) {
  const ready = usePageReady();
  const Tag = tags[as];

  return (
    <div className={cn('mask overflow-hidden', maskClassName)}>
      <Tag
        className={cn('reveal-text', className)}
        initial={{ y: '120%', skewY: 4 }}
        animate={ready ? { y: '0%', skewY: 0 } : undefined}
        transition={{ duration: duration / 1000, delay: delay / 1000, ease: EASE_OUT_CUBIC }}
      >
        {children}
      </Tag>
    </div>
  );
}
