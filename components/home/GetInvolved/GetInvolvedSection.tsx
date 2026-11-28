import GetInvolvedImage from './_parts/GetInvolvedImage';
import GetInvolvedText from './_parts/GetInvolvedText';
import type { SocialLink } from '@/types/content';

interface GetInvolvedSectionProps {
  heading: string;
  title: string;
  description: string;
  discordHref: string;
  discordLabel: string;
  sunDevilCentralHref: string;
  sunDevilCentralLabel: string;
  socials: SocialLink[];
  illustration: { src: string; alt: string };
}

export default function GetInvolvedSection({
  heading,
  title,
  description,
  discordHref,
  discordLabel,
  sunDevilCentralHref,
  sunDevilCentralLabel,
  socials,
  illustration,
}: GetInvolvedSectionProps) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <GetInvolvedText
            heading={heading}
            title={title}
            description={description}
            discordHref={discordHref}
            discordLabel={discordLabel}
            sunDevilCentralHref={sunDevilCentralHref}
            sunDevilCentralLabel={sunDevilCentralLabel}
            socials={socials}
          />

          <GetInvolvedImage illustrationSrc={illustration.src} illustrationAlt={illustration.alt} />
        </div>
      </div>
    </section>
  );
}
