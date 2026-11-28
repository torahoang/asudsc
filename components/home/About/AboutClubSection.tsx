import React from "react";
import FeatureCard from "./_parts/FeatureCard";
import type { FeatureCardData } from "@/types/content";

type AboutClubSectionProps = {
  heading: string;
  paragraphs: string[];
  cards: FeatureCardData[];
  className?: string;
};

export default function AboutClubSection({ heading, paragraphs, cards, className = "" }: AboutClubSectionProps) {
  return (
    // id is the target of the navbar's "About" link; scroll-mt keeps the heading clear of the fixed navbar.
    <section id="about-section" className={`scroll-mt-[79px] ${className}`.trim()} aria-label={heading}>
      {/* Outer container */}
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Make the about text match the cards row width; pad 20px on both sides */}
        <div className="mx-auto w-full max-w-6xl px-[20px] text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            {heading}
          </h2>

          <div className="mt-6 space-y-4 text-base leading-7 text-neutral-600">
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>

        {/* Cards span the same max width (start of card 1 to end of card 3) */}
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {cards.map((card) => (
            <FeatureCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
