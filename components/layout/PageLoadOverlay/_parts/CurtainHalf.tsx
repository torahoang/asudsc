/**
 * One white half of the loading curtain. It slides out to its own side when the curtain opens.
 * 1px wider than half so no hairline of the page shows through the seam at fractional widths.
 */
export default function CurtainHalf({ side }: { side: 'left' | 'right' }) {
  return (
    <div
      data-plo-side={side}
      className={`h-full w-[calc(50%+1px)] shrink-0 bg-white will-change-transform ${side === 'right' ? '-ml-px' : ''}`}
    />
  );
}
