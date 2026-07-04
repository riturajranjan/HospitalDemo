import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ subsets: ['latin'], weight: ['400','500','600','700','800'], variable: '--font-poppins' })

export const metadata = {
  title: 'Hospital | 24-Hour Emergency & Ayushman Free Treatment',
  description: 'Hospital — 24-hour emergency care, Ayushman Bharat free treatment & surgery, qualified doctors on NH 28. Rated 4.8★ by 171+ patients. Call 099999 99999.',
  keywords: 'hospital in Muzaffarpur, Ayushman card hospital Muzaffarpur, 24 hour hospital Muzaffarpur Bihar, best hospital Kacchi Pakki Chowk, आयुष्मान कार्ड अस्पताल मुजफ्फरपुर, मुजफ्फरपुर  हॉस्पिटल',
  openGraph: {
    title: 'Hospital — 24 Hours · Ayushman Bharat Free Treatment',
    description: 'Trusted 24-hour hospital on NH 28. Free surgery under Ayushman Bharat. Rated 4.8★ by 171+ patients.',
    type: 'website',
    locale: 'en_IN',
  },
  alternates: {
    languages: {
      'en-IN': '/',
      'hi-IN': '/?lang=hi',
    }
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }) {
  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'Hospital',
    'name': 'Muzaffarpur  Hospital',
    'alternateName': 'मुजफ्फरपुर  हॉस्पिटल',
    'image': 'https://images.pexels.com/photos/5619462/pexels-photo-5619462.jpeg',
    'telephone': '+91-9999999999',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'KMuzaffarpur',
      'addressLocality': 'Muzaffarpur',
      'addressRegion': 'Bihar',
      'postalCode': '842002',
      'addressCountry': 'IN'
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.8',
      'reviewCount': '171'
    },
    'openingHours': 'Mo-Su 00:00-23:59',
    'medicalSpecialty': ['GeneralMedicine','Surgery','Emergency','Gynecology','Orthopedic','Pediatric']
  }

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="canonical" href="https://muzaffarpurroyalhospital.vercel.app/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900">
        {children}
      </body>
    </html>
  )
}
