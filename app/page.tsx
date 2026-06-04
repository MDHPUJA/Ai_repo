import Image from 'next/image';
import { ButtonLink } from '@/components/ButtonLink';
import { services, testimonials, values } from '@/lib/content';

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-asphalt text-white">
        <div className="absolute inset-0 bg-garage-grid bg-[length:36px_36px] opacity-30" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-ignition/20 blur-3xl" />
        <div className="container-padded relative grid min-h-[720px] items-center gap-12 py-20 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-ignition/40 bg-ignition/10 px-4 py-2 text-sm font-semibold text-orange-200">One-year warranty • Primer • Rust protection • Polishing</p>
            <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">Modern car denting, painting, and body repair booking.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Get a transparent estimate, upload damage photos, choose your preferred appointment date, and follow a professional repair process built around high-quality workmanship and honest pricing.</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/booking">Book your repair</ButtonLink>
              <ButtonLink href="/services" variant="secondary">Explore services</ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-ignition/30 to-white/10 blur-2xl" />
            <Image src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=85" alt="Premium auto body workshop" width={900} height={720} priority className="relative rounded-[2rem] object-cover shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 dark:bg-graphite">
        <div className="container-padded">
          <div className="max-w-2xl">
            <p className="font-bold uppercase tracking-[0.2em] text-ignition">Services overview</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Everything your bodywork needs, under one roof.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.slug} className="card-surface p-7 transition hover:-translate-y-1 hover:border-ignition/50">
                <span className="text-4xl text-ignition">{service.icon}</span>
                <h3 className="mt-5 text-2xl font-black">{service.title}</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-asphalt">
        <div className="container-padded grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:items-center">
          <div>
            <p className="font-bold uppercase tracking-[0.2em] text-ignition">Why choose us</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">A cleaner process from quote to handover.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">We document damage, explain the repair plan, protect against rust, use professional primer systems, and include machine polishing so your vehicle leaves looking ready for the road.</p>
            <div className="mt-8"><ButtonLink href="/warranty" variant="secondary">Read warranty policy</ButtonLink></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 font-semibold dark:border-white/10 dark:bg-white/[0.04]">✓ {value}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 dark:bg-graphite">
        <div className="container-padded">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-bold uppercase tracking-[0.2em] text-ignition">Customer testimonials</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Trusted for premium finishes.</h2>
            </div>
            <ButtonLink href="/booking">Start booking</ButtonLink>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="card-surface p-7">
                <blockquote className="text-lg leading-8 text-slate-700 dark:text-slate-200">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-6 font-bold">{testimonial.name}<span className="block text-sm font-medium text-slate-500">{testimonial.vehicle}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-asphalt py-16 text-white">
        <div className="container-padded grid gap-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-3xl font-black sm:text-4xl">Ready for a transparent repair estimate?</h2>
            <p className="mt-3 text-slate-300">Upload photos and choose a preferred appointment date in minutes.</p>
          </div>
          <ButtonLink href="/booking">Book now</ButtonLink>
        </div>
      </section>
    </>
  );
}
