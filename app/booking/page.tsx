import type { Metadata } from 'next';
import { BookingForm } from '@/components/BookingForm';

export const metadata: Metadata = {
  title: 'Book a Repair',
  description: 'Book an appointment for car dent repair, painting, rust treatment, scratch removal, or polishing.'
};

export default function BookingPage() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-asphalt">
      <div className="container-padded grid gap-10 lg:grid-cols-[0.75fr_1fr]">
        <div>
          <p className="font-bold uppercase tracking-[0.2em] text-ignition">Booking</p>
          <h1 className="mt-3 text-5xl font-black tracking-tight">Upload damage photos and choose a preferred date.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">Your request creates a booking record in MySQL and uploads repair photos to Cloudinary. Our advisor confirms pricing and availability before work begins.</p>
          <div className="mt-8 rounded-3xl border border-ignition/30 bg-ignition/10 p-6 text-sm leading-7 text-orange-100 dark:text-orange-100">
            <strong>Booking confirmation:</strong> After submitting, you will receive an on-screen confirmation number. Admin staff can update your booking status from the dashboard API.
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
