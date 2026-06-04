import Link from 'next/link';
import { business } from '@/lib/content';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-asphalt text-white">
      <div className="container-padded grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-black uppercase tracking-[0.22em]">{business.name}</p>
          <p className="mt-4 max-w-xl text-slate-400">Premium denting, painting, rust protection, and machine polishing with transparent repair updates and a one-year paint and body warranty.</p>
        </div>
        <div>
          <p className="font-bold">Pages</p>
          <div className="mt-4 grid gap-2 text-slate-400">
            <Link href="/services">Services</Link>
            <Link href="/booking">Booking</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/warranty">Warranty</Link>
          </div>
        </div>
        <div>
          <p className="font-bold">Contact</p>
          <div className="mt-4 grid gap-2 text-slate-400">
            <a href={`tel:${business.phone.replace(/\s/g, '')}`}>{business.phone}</a>
            <a href={`https://wa.me/${business.whatsapp}`}>WhatsApp estimate</a>
            <span>{business.address}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-500">© {new Date().getFullYear()} {business.name}. All rights reserved.</div>
    </footer>
  );
}
