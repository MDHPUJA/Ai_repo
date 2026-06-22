import Link from 'next/link';
import { business } from '@/lib/content';
import { ButtonLink } from './ButtonLink';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/warranty', label: 'Warranty' },
  { href: '/contact', label: 'Contact' }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-asphalt/90 backdrop-blur-xl">
      <div className="container-padded flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label={`${business.name} home`}>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ignition font-black text-white shadow-glow">PA</span>
          <span className="hidden sm:block">
            <span className="block text-sm font-black uppercase tracking-[0.24em] text-white">Precision</span>
            <span className="block text-xs uppercase tracking-[0.2em] text-slate-400">Auto Body Studio</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-300 lg:flex" aria-label="Main navigation">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-ignition">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a className="hidden text-sm font-semibold text-slate-300 hover:text-white md:block" href={`tel:${business.phone.replace(/\s/g, '')}`}>
            {business.phone}
          </a>
          <ButtonLink href="/booking">Book repair</ButtonLink>
        </div>
      </div>
    </header>
  );
}
