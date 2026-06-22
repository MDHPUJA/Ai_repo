import Image from 'next/image';
import type { Metadata } from 'next';
import { galleryImages } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Before & After Gallery',
  description: 'Before and after car dent repair, painting, and polishing gallery.'
};

export default function GalleryPage() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-asphalt">
      <div className="container-padded">
        <div className="max-w-3xl">
          <p className="font-bold uppercase tracking-[0.2em] text-ignition">Gallery</p>
          <h1 className="mt-3 text-5xl font-black tracking-tight">Before and after repair photos.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">Use the admin gallery API to replace these starter examples with real Cloudinary-hosted repair photos.</p>
        </div>
        <div className="mt-12 grid gap-8">
          {galleryImages.map((item) => (
            <article key={item.title} className="card-surface overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="relative min-h-80">
                  <Image src={item.before} alt={`${item.title} before`} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                  <span className="absolute left-4 top-4 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white">Before</span>
                </div>
                <div className="relative min-h-80">
                  <Image src={item.after} alt={`${item.title} after`} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                  <span className="absolute left-4 top-4 rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white">After</span>
                </div>
              </div>
              <div className="p-6"><h2 className="text-2xl font-black">{item.title}</h2></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
