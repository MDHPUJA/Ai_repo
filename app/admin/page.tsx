import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  description: 'Admin dashboard for bookings, status updates, gallery images, and customer inquiries.'
};

export default function AdminPage() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-asphalt">
      <div className="container-padded">
        <p className="font-bold uppercase tracking-[0.2em] text-ignition">Admin</p>
        <h1 className="mt-3 text-5xl font-black tracking-tight">Garage operations dashboard.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">Use the secured API endpoints with the <code className="rounded bg-black/10 px-2 py-1 dark:bg-white/10">x-admin-token</code> header to view bookings, update booking status, manage gallery images, and manage customer inquiries.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            ['View bookings', 'GET /api/bookings'],
            ['Update booking status', 'PATCH /api/bookings/:id/status'],
            ['Manage gallery images', 'GET/POST/DELETE /api/gallery'],
            ['Manage customer inquiries', 'GET /api/contact']
          ].map(([title, endpoint]) => (
            <div key={title} className="card-surface p-7">
              <h2 className="text-2xl font-black">{title}</h2>
              <p className="mt-3 font-mono text-sm text-ignition">{endpoint}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
