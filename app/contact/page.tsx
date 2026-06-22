import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { business } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact the garage by phone, WhatsApp, or map location.'
};

export default function ContactPage() {
  const mapSrc = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED || 'https://www.google.com/maps?q=auto%20body%20shop&output=embed';

  return (
    <section className="section-padding bg-slate-50 dark:bg-asphalt">
      <div className="container-padded grid gap-10 lg:grid-cols-[0.75fr_1fr]">
        <div>
          <p className="font-bold uppercase tracking-[0.2em] text-ignition">Contact</p>
          <h1 className="mt-3 text-5xl font-black tracking-tight">Talk to an auto body repair advisor.</h1>
          <div className="mt-8 grid gap-4">
            <a className="card-surface p-6 text-xl font-bold hover:border-ignition/50" href={`tel:${business.phone.replace(/\s/g, '')}`}>Phone: {business.phone}</a>
            <a className="card-surface p-6 text-xl font-bold hover:border-ignition/50" href={`https://wa.me/${business.whatsapp}`}>WhatsApp: +{business.whatsapp}</a>
            <div className="card-surface p-6 text-xl font-bold">Address: {business.address}</div>
          </div>
        </div>
        <div className="grid gap-6">
          <ContactForm />
          <iframe title="Google Maps location" src={mapSrc} className="h-96 w-full rounded-3xl border-0 shadow-xl" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}
