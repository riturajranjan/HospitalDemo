import './globals.css';
import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll-provider';
import { CustomCursor } from '@/components/providers/custom-cursor';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Cenametic Hospital — Multi-Specialty Care, Cinematically Precise',
  description:
    'Cenametic Hospital delivers world-class multi-specialty healthcare with cinematic precision. Cardiology, Neurology, Oncology, Orthopedics, Pediatrics & 24×7 Emergency Care.',
  keywords: [
    'hospital',
    'multi-specialty hospital',
    'cardiology',
    'neurology',
    'oncology',
    'emergency care',
    'Cenametic Hospital',
  ],
  openGraph: {
    title: 'Cenametic Hospital — Multi-Specialty Care',
    description:
      'World-class multi-specialty healthcare with cinematic precision. Book your appointment today.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="font-body bg-navy-900 text-slate-100 antialiased">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
