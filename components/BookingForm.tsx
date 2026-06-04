'use client';

import { useState } from 'react';
import { services } from '@/lib/content';

export function BookingForm() {
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setConfirmation(null);
    setIsSubmitting(true);

    const form = event.currentTarget;
    const response = await fetch('/api/bookings', {
      method: 'POST',
      body: new FormData(form)
    });

    const data = (await response.json()) as { bookingId?: number; message?: string; error?: string };
    setIsSubmitting(false);

    if (!response.ok) {
      setError(data.error || 'Booking could not be submitted. Please check your details and try again.');
      return;
    }

    form.reset();
    setConfirmation(`Booking #${data.bookingId}: ${data.message}`);
  }

  return (
    <form onSubmit={handleSubmit} className="card-surface grid gap-5 p-6 sm:p-8">
      {confirmation && <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 font-semibold text-emerald-700 dark:text-emerald-200">{confirmation}</div>}
      {error && <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 font-semibold text-red-700 dark:text-red-200">{error}</div>}
      <h2 className="text-2xl font-black">Customer information</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">Full name<input className="input-field" name="name" required /></label>
        <label className="grid gap-2 text-sm font-semibold">Email<input className="input-field" type="email" name="email" required /></label>
        <label className="grid gap-2 text-sm font-semibold">Phone<input className="input-field" name="phone" required /></label>
        <label className="grid gap-2 text-sm font-semibold">Preferred appointment date<input className="input-field" type="date" name="preferredDate" required /></label>
      </div>

      <h2 className="pt-3 text-2xl font-black">Vehicle details</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold">Make<input className="input-field" name="vehicleMake" required /></label>
        <label className="grid gap-2 text-sm font-semibold">Model<input className="input-field" name="vehicleModel" required /></label>
        <label className="grid gap-2 text-sm font-semibold">Year<input className="input-field" name="vehicleYear" inputMode="numeric" maxLength={4} required /></label>
      </div>

      <label className="grid gap-2 text-sm font-semibold">Service needed<select className="input-field" name="serviceType" required><option value="">Select service</option>{services.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}</select></label>
      <label className="grid gap-2 text-sm font-semibold">Damage description<textarea className="input-field min-h-36" name="damageDescription" placeholder="Tell us where the damage is, how it happened, and what finish you expect." required /></label>
      <label className="grid gap-2 text-sm font-semibold">Damage images<input className="input-field file:mr-4 file:rounded-full file:border-0 file:bg-ignition file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white" type="file" name="images" accept="image/*" multiple /></label>
      <button className="mt-3 rounded-full bg-ignition px-7 py-4 font-bold text-white shadow-glow transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'Submit booking request'}</button>
    </form>
  );
}
