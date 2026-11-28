import { SmartLink } from '@/components/ui/ExternalLink';

export default function ActionButton({
  href,
  children,
  variant = 'primary',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}) {
  const base =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';
  const styles =
    variant === 'primary'
      ? 'bg-brand-primary text-white hover:bg-brand-primary-hover focus-visible:ring-brand-primary'
      : 'bg-brand-secondary text-white hover:bg-brand-secondary-hover focus-visible:ring-brand-secondary';

  return (
    <SmartLink href={href} className={`${base} ${styles}`}>
      {children}
    </SmartLink>
  );
}
