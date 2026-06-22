export const business = {
  name: 'Precision Auto Body Studio',
  tagline: 'Premium denting, painting, and body repair with honest pricing.',
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+1 555 017 7824',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '15550177824',
  address: '1248 Industrial Way, Suite 9, Your City',
  email: 'bookings@precisionautobody.example'
};

export const services = [
  {
    title: 'Dent Repair',
    slug: 'dent-repair',
    description: 'Panel-safe dent correction for door dings, creases, and accident damage.',
    details: 'We inspect panel stress, access points, filler needs, and paint matching before quoting.',
    icon: '◒'
  },
  {
    title: 'Full Body Painting',
    slug: 'full-body-painting',
    description: 'Complete repaint packages with professional primer, booth prep, and clear coat finishing.',
    details: 'Includes surface preparation, primer application, base coat, clear coat, curing, and machine polishing.',
    icon: '⬢'
  },
  {
    title: 'Panel Painting',
    slug: 'panel-painting',
    description: 'Factory-style color matching for bumpers, fenders, doors, hoods, and quarter panels.',
    details: 'We blend adjacent areas when needed for a seamless finish under natural light.',
    icon: '▰'
  },
  {
    title: 'Rust Treatment',
    slug: 'rust-treatment',
    description: 'Rust removal, neutralization, sealing, and protective treatment before refinishing.',
    details: 'Corroded areas are treated before primer and paint to help prevent recurrence.',
    icon: '◇'
  },
  {
    title: 'Scratch Removal',
    slug: 'scratch-removal',
    description: 'Clear-coat correction, touch-up painting, and refinishing for deeper scratches.',
    details: 'We determine whether polishing, localized paint, or full panel refinishing is best.',
    icon: '╱'
  },
  {
    title: 'Machine Polishing',
    slug: 'polishing',
    description: 'Multi-stage machine polishing included with paint and body work for a premium handover.',
    details: 'Finishing removes haze and light sanding marks, restoring gloss and depth.',
    icon: '✦'
  }
];

export const values = [
  'High-quality workmanship',
  'Honest pricing with clear estimates',
  'One-year warranty on paint and body work',
  'Professional primer before painting',
  'Rust protection treatment',
  'Machine polishing included',
  'Transparent repair updates'
];

export const testimonials = [
  {
    name: 'Maya R.',
    vehicle: 'Honda Civic',
    quote: 'The quote was clear, the repair process was explained, and the paint match looked factory fresh.'
  },
  {
    name: 'Daniel K.',
    vehicle: 'BMW 3 Series',
    quote: 'They fixed a deep quarter-panel dent and included polishing. Honest pricing and premium work.'
  },
  {
    name: 'Sophia L.',
    vehicle: 'Toyota RAV4',
    quote: 'I liked the photo updates and warranty. The rust treatment and finish exceeded expectations.'
  }
];

export const galleryImages = [
  {
    title: 'Front bumper repaint',
    before: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Door dent and scratch repair',
    before: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Full body paint correction',
    before: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80'
  }
];
