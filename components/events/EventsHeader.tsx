import RevealText from '@/components/ui/RevealText';

/** "Our Events": slides up out of its mask in 500ms once the loading curtain opens (Webflow "Heading-Load"). */
export default function EventsHeader({ heading, children }: { heading: string; children?: React.ReactNode }) {
  return (
    <header className="mx-auto w-full max-w-5xl px-6 pt-20 sm:px-10 sm:pt-24 lg:pt-28">
      <RevealText
        as="h1"
        duration={500}
        className="text-center text-4xl font-semibold tracking-tight text-neutral-900 sm:text-6xl"
      >
        {heading}
      </RevealText>
      {children}
    </header>
  );
}
