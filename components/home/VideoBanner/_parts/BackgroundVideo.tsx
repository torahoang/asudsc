import React from 'react';

interface BackgroundVideoProps {
  posterUrl: string;
  videoUrls: { mp4: string; webm: string };
  children?: React.ReactNode;
}

export default function BackgroundVideo({ posterUrl, videoUrls, children }: BackgroundVideoProps) {
  return (
    <div className="relative w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ backgroundImage: `url("${posterUrl}")` }}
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
