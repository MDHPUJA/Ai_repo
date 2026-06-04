import Link from 'next/link';
import type { ReactNode } from 'react';

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
};

export function ButtonLink({ href, children, variant = 'primary' }: ButtonLinkProps) {
  const className =
    variant === 'primary'
      ? 'inline-flex items-center justify-center rounded-full bg-ignition px-6 py-3 font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-orange-600'
      : 'inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:border-ignition hover:text-ignition dark:border-white/20 dark:text-white';

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
