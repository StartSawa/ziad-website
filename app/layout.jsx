import './globals.css'
import { Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google'

const serif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://ziadhassan.com'),
  title: 'Ziad Hassan',
  description:
    'Ziad Hassan is a founder and entrepreneur. Raised in El Jadida, Morocco. Educated at Northeastern University and Harvard Business School. Founder of Early Admit. Now building Sawa, an AI-native email marketing agency for ecommerce brands.',
  openGraph: {
    title: 'Ziad Hassan',
    description:
      'Founder and entrepreneur. From El Jadida to Harvard Business School. Now building Sawa.',
    type: 'profile',
    url: 'https://ziadhassan.com',
  },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ziad Hassan',
  jobTitle: 'Founder',
  description:
    'Founder and entrepreneur building Sawa, an AI-native email marketing agency for ecommerce brands.',
  birthPlace: { '@type': 'Place', name: 'El Jadida, Morocco' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Northeastern University' },
    { '@type': 'CollegeOrUniversity', name: 'Harvard Business School' },
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Sawa',
    description: 'AI-native email marketing agency for ecommerce brands.',
  },
  sameAs: ['https://www.linkedin.com/in/ziad-has/'],
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Sawa',
  description:
    'AI-native email marketing agency that runs the entire email channel for ecommerce brands, from strategy to execution.',
  founder: { '@type': 'Person', name: 'Ziad Hassan' },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        {children}
        <div className="grain" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </body>
    </html>
  )
}
