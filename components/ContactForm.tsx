'use client';

import { useState } from 'react';

export function ContactForm() {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    setIsSubmitting(true);

    const form = event.currentTarget;
    const response = await fetch('/api/contact', { method: 'POST', body: new FormData(form) });
    const data = (await response.json()) as { message?: string; error?: string };
    setIsSubmitting(false);

    if (!response.ok) {
      setError(data.error || 'Inquiry could not be sent.');
      return;
    }

    form.reset();
    setMessage(data.message || 'Inquiry received.');
  }

  return (
    <form onSubmit={handleSubmit} className="card-surface grid gap-4 p-6">
      <h2 className="text-2xl font-black">Send inquiry</h2>
      {message && <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 font-semibold text-emerald-700 dark:text-emerald-200">{message}</div>}
      {error && <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 font-semibold text-red-700 dark:text-red-200">{error}</div>}
      <input className="input-field" name="name" placeholder="Full name" required />
      <input className="input-field" type="email" name="email" placeholder="Email" required />
      <input className="input-field" name="phone" placeholder="Phone" />
      <textarea className="input-field min-h-32" name="message" placeholder="How can we help?" required />
      <button className="rounded-full bg-ignition px-7 py-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send message'}</button>
    </form>
  );
}
