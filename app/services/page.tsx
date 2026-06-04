import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ButtonLink';
import { services } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Dent repair, full body painting, panel painting, rust treatment, scratch removal, and polishing services.'
};

export default function ServicesPage() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-asphalt">
      <div className="container-padded">
        <div className="max-w-3xl">
          <p className="font-bold uppercase tracking-[0.2em] text-ignition">Repair services</p>
          <h1 className="mt-3 text-5xl font-black tracking-tight">Precision bodywork and automotive paint services.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">Every service is built around documented prep, honest pricing, professional primer application, and high-gloss finishing.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article id={service.slug} key={service.slug} className="card-surface p-8">
              <div className="flex items-start gap-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ignition/10 text-3xl text-ignition">{service.icon}</span>
                <div>
                  <h2 className="text-2xl font-black">{service.title}</h2>
                  <p className="mt-3 text-slate-600 dark:text-slate-300">{service.description}</p>
                  <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">{service.details}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-[2rem] bg-asphalt p-8 text-white md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-black">Not sure which service you need?</h2>
            <p className="mt-2 text-slate-300">Send damage photos and we will recommend the right repair path.</p>
          </div>
          <div className="mt-6 md:mt-0"><ButtonLink href="/booking">Request estimate</ButtonLink></div>
        </div>
      </div>
    </section>
  );
}
