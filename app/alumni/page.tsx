import type { Metadata } from 'next';
import AlumniGrid from '@/components/alumni/AlumniGrid';
import PageReadyProvider from '@/components/layout/PageReady/PageReadyProvider';
import { alumni, alumniPage } from '@/content/alumni';

export const metadata: Metadata = {
  title: alumniPage.title,
  description: alumniPage.description,
  alternates: { canonical: '/alumni' },
};

export default function AlumniPage() {
  return (
    <PageReadyProvider overlay="alumni">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <h1 className="text-center text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
          {alumniPage.title}
        </h1>
        <div className="mt-12 sm:mt-16">
          <AlumniGrid alumni={alumni} />
        </div>
      </div>
    </PageReadyProvider>
  );
}
