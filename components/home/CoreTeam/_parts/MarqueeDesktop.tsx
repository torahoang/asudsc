'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import ImageHolder from '@/components/ui/ImageHolder';
import MemberLink from './MemberLink';
import type { TeamMember } from '@/types/content';

type TeamCardProps = {
  member: TeamMember;
  priority?: boolean;
};

function TeamCardDesktop({ member, priority }: TeamCardProps) {
  return (
    <div className="flex w-[15.5rem] flex-col items-center text-center sm:w-[16.5rem]">
      <div className="relative h-44 w-44 overflow-hidden rounded-full ring-2 ring-neutral-300 sm:h-48 sm:w-48">
        <ImageHolder
          src={member.imageSrc}
          alt={member.imageAlt}
          width={400}
          height={400}
          priority={priority}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mt-5 text-xl font-semibold text-neutral-800">{member.name}</div>

      <div className="mt-2 text-sm leading-relaxed text-neutral-600">{member.role}</div>
    </div>
  );
}

export type MarqueeDesktopProps = {
  members: TeamMember[];
  desktopSpeedSeconds?: number;
  pauseOnHover?: boolean;
};

export default function MarqueeDesktop({
  members,
  desktopSpeedSeconds = 45,
  pauseOnHover = true,
}: MarqueeDesktopProps) {
  return (
    <div
      className={[
        'hidden sm:flex flex-nowrap',
        'animate-team-infinite-scroll',
        pauseOnHover ? 'hover:[animation-play-state:paused]' : '',
        'motion-reduce:animate-none',
      ].join(' ')}
      style={
        {
          ['--team-scroll-duration' as any]: `${desktopSpeedSeconds}s`,
        } as React.CSSProperties
      }
    >
      {/* First pass */}
      <ul className="flex w-max items-stretch gap-10 pr-10">
        {members.map((m, idx) => (
          <li key={`d-${idx}-${m.name}`} className="shrink-0">
            <MemberLink href={m.href}>
              <TeamCardDesktop member={m} priority={idx < 4} />
            </MemberLink>
          </li>
        ))}
      </ul>

      {/* Duplicate pass (aria-hidden) */}
      <ul className="flex w-max items-stretch gap-10 pr-10" aria-hidden="true">
        {members.map((m, idx) => (
          <li key={`ddup-${idx}-${m.name}`} className="shrink-0">
            <MemberLink href={m.href} duplicate>
              <TeamCardDesktop member={m} />
            </MemberLink>
          </li>
        ))}
      </ul>
    </div>
  );
}