import React from 'react';
import { preload } from 'react-dom';

interface BackgroundVideoProps {
  posterUrl: string;
  videoUrls: { mp4: string; webm: string };
  children?: React.ReactNode;
}

export default function BackgroundVideo({ posterUrl, videoUrls, children }: BackgroundVideoProps) {
  // The poster is the home page's largest paint (LCP). Preloading it from <head> lets the browser
  // fetch it right away instead of after the CSS and the video element are parsed.
  preload(posterUrl, { as: 'image', fetchPriority: 'high' });

  return (
    <div className="relative w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={posterUrl}
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={videoUrls.mp4} type="video/mp4" />
        <source src={videoUrls.webm} type="video/webm" />
      </video>
      {/* Dark layer over the video so the white text stays readable (live Webflow: #0009 = black at 60%). */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
