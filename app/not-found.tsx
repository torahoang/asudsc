import type { Metadata } from 'next';
import ActionButton from '@/components/ui/ActionButton';

export const metadata: Metadata = {
  title: 'Page Not Found',
};

/** Custom 404 (same copy as the Webflow one), inside the normal navbar + footer layout. */
export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-google-blue">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">Page Not Found</h1>
      <p className="mt-4 max-w-md text-base leading-7 text-neutral-600 sm:text-lg">
        The page you are looking for doesn&apos;t exist or has been moved
      </p>
      <div className="mt-10">
        <ActionButton href="/">Back to Home</ActionButton>
      </div>
    </section>
  );
}
