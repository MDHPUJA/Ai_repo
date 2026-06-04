import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { business } from '@/lib/content';

export const metadata: Metadata = {
  title: {
    default: `${business.name} | Denting, Painting & Body Repair`,
    template: `%s | ${business.name}`
  },
  description: 'Book premium car dent repair, full body painting, rust treatment, scratch removal, and machine polishing with honest pricing and a one-year warranty.',
  keywords: ['car dent repair', 'auto body painting', 'body shop booking', 'rust treatment', 'scratch removal', 'machine polishing'],
  openGraph: {
    title: `${business.name} | Premium Auto Body Repair`,
    description: 'Transparent automotive denting, painting, and body repair with one-year warranty.',
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
