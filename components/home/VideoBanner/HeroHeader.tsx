import React from 'react';
import BackgroundVideo from './_parts/BackgroundVideo';
import HeroHeading from './_parts/HeroHeading';
import HeroText from './_parts/HeroText';

type HeroHeaderProps = {
  video: { mp4: string; webm: string; poster: string };
  headingLines: readonly string[];
  tagline: string;
};

export default function HeroHeader({ video, headingLines, tagline }: HeroHeaderProps) {
  return (
    <BackgroundVideo posterUrl={video.poster} videoUrls={{ mp4: video.mp4, webm: video.webm }}>
      <header
        id="home"
        className="flex items-center justify-center min-h-[40vh] sm:min-h-[50vh] md:min-h-[60vh] px-4 sm:px-6 md:px-10 py-10"
      >
        <div className="text-center max-w-xs sm:max-w-xl md:max-w-3xl lg:max-w-5xl mx-auto w-full">
          {/* Webflow stagger after the curtain: line 1 at 0ms, line 2 at 200ms, tagline at 500ms. */}
          {headingLines.map((line, i) => (
            <HeroHeading
              key={line}
              delay={i * 200}
              className="text-4xl sm:text-3xl md:text-4xl lg:text-6xl leading-tight"
            >
              <strong>{line}</strong>
            </HeroHeading>
          ))}

          <HeroText delay={500}>{tagline}</HeroText>
        </div>
      </header>
    </BackgroundVideo>
  );
}
