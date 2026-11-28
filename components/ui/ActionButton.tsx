import { SmartLink } from '@/components/ui/ExternalLink';

const variants = {
  primary: 'bg-brand-primary text-white hover:bg-brand-primary-hover focus-visible:ring-brand-primary',
  secondary: 'bg-brand-secondary text-white hover:bg-brand-secondary-hover focus-visible:ring-brand-secondary',
  /** Quieter button for secondary actions next to a primary one. */
  outline:
    'bg-white text-neutral-900 ring-1 ring-inset ring-neutral-300 hover:bg-neutral-50 focus-visible:ring-neutral-500',
} as const;

export default function ActionButton({
  href,
  children,
  variant = 'primary',
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
}) {
  const base =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

  return (
    <SmartLink href={href} className={`${base} ${variants[variant]}`}>
      {children}
    </SmartLink>
  );
}
