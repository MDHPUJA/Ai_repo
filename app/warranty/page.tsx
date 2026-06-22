import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ButtonLink';

export const metadata: Metadata = {
  title: 'Warranty Policy',
  description: 'One-year warranty policy and terms for paint and body work.'
};

export default function WarrantyPage() {
  const terms = [
    'Warranty applies for one year from the invoice date on qualifying paint and body work performed by our workshop.',
    'Coverage includes peeling, abnormal paint failure, and workmanship defects under normal vehicle use.',
    'Rust repair areas are covered when the recommended rust protection treatment is completed as part of the job.',
    'Warranty excludes new accident damage, stone chips, misuse, chemical exposure, prior hidden repairs, and panels repaired elsewhere after handover.',
    'Customers must keep the invoice and contact us promptly if a covered issue appears.'
  ];

  return (
    <section className="section-padding bg-white dark:bg-asphalt">
      <div className="container-padded grid gap-10 lg:grid-cols-[0.75fr_1fr]">
        <div>
          <p className="font-bold uppercase tracking-[0.2em] text-ignition">One-year warranty</p>
          <h1 className="mt-3 text-5xl font-black tracking-tight">Confidence in our paint and body work.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">Our warranty reflects careful prep, professional primer application, rust protection, controlled paint processes, and machine polishing.</p>
          <div className="mt-8"><ButtonLink href="/booking">Book warranty-backed repair</ButtonLink></div>
        </div>
        <div className="card-surface p-8">
          <h2 className="text-3xl font-black">Terms and conditions</h2>
          <ul className="mt-6 grid gap-4">
            {terms.map((term) => (
              <li key={term} className="rounded-2xl bg-slate-50 p-5 text-slate-700 dark:bg-white/[0.04] dark:text-slate-300">✓ {term}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
