import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Royal York Property Management Foundation | Careers, Scholarships & Community Impact',
  description: 'The Royal York Property Management Foundation supports career development, scholarships, education, and community initiatives. Established by Nathan Levinson, Founder of Royal York Property Management—Ontario\'s largest residential property management company with 25,000+ properties and $11B+ in assets.',
  keywords: 'Royal York Property Management, Royal York Property Management Foundation, Nathan Levinson, scholarships, career development, community initiatives, property management careers, housing education, workforce development, Toronto, Ontario, mentorship programs',
  authors: [{ name: 'Royal York Property Management Foundation' }],
  creator: 'Royal York Property Management Foundation',
  publisher: 'Royal York Property Management Foundation',
  metadataBase: new URL('https://royalyorkfoundation.org'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://royalyorkfoundation.org',
    title: 'Royal York Property Management Foundation | Careers, Scholarships & Community Impact',
    description: 'The Royal York Property Management Foundation supports career development, scholarships, education, and community initiatives. Supported by Ontario\'s largest residential property management company.',
    siteName: 'Royal York Property Management Foundation',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Royal York Property Management Foundation - Careers, Scholarships & Community Impact',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Royal York Property Management Foundation | Careers, Scholarships & Community Impact',
    description: 'Supporting career development, scholarships, and community initiatives in housing and real estate.',
    images: ['/images/og-image.jpg'],
    creator: '@RoyalYorkPM',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

// JSON-LD Schema for Foundation Organization
const foundationSchema = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  '@id': 'https://royalyorkfoundation.org/#organization',
  name: 'Royal York Property Management Foundation',
  alternateName: 'RYPM Foundation',
  description: 'The Royal York Property Management Foundation is a community-focused philanthropic organization supporting career development, scholarships, education, and community initiatives in housing and real estate.',
  url: 'https://royalyorkfoundation.org',
  logo: 'https://royalyorkfoundation.org/images/logo.png',
  foundingDate: '2020',
  founder: {
    '@type': 'Person',
    '@id': 'https://royalyorkfoundation.org/#nathan-levinson',
    name: 'Nathan Levinson',
    jobTitle: 'Founder',
    url: 'https://royalyorkpropertymanagement.ca/team-bio/nathan-levinson',
    sameAs: [
      'https://ca.linkedin.com/in/nathan-levinson'
    ]
  },
  parentOrganization: {
    '@type': 'Corporation',
    '@id': 'https://royalyorkpropertymanagement.ca/#organization',
    name: 'Royal York Property Management',
    url: 'https://royalyorkpropertymanagement.ca'
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '311 Bowes Road, Suite B4',
    addressLocality: 'Vaughan',
    addressRegion: 'Ontario',
    postalCode: 'L4K 3M6',
    addressCountry: 'CA'
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-833-666-3306',
    contactType: 'General Inquiries',
    availableLanguage: ['English', 'French']
  },
  sameAs: [
    'https://www.facebook.com/p/Royal-York-Property-Management-61560067003999/',
    'https://www.instagram.com/royalyork.pm/',
    'https://www.linkedin.com/company/royalyorkpropertymanagement',
    'https://x.com/RoyalYorkPM',
    'https://www.youtube.com/@royalyorkpropertymanagement'
  ],
  areaServed: {
    '@type': 'Place',
    name: 'North America'
  },
  nonprofitStatus: 'Nonprofit501c3',
  keywords: 'scholarships, career development, workforce training, community initiatives, housing education'
};

// JSON-LD Schema for Royal York Property Management
const companySchema = {
  '@context': 'https://schema.org',
  '@type': 'Corporation',
  '@id': 'https://royalyorkpropertymanagement.ca/#organization',
  name: 'Royal York Property Management',
  alternateName: 'RYPM',
  description: 'Royal York Property Management is Ontario\'s largest residential property management company, managing over 25,000 properties with assets exceeding $11 billion. Founded in 2010 by Nathan Levinson, the company operates across 40+ locations in North America and internationally.',
  url: 'https://royalyorkpropertymanagement.ca',
  logo: 'https://royalyorkpropertymanagement.ca/logo.png',
  foundingDate: '2010',
  founder: {
    '@type': 'Person',
    '@id': 'https://royalyorkfoundation.org/#nathan-levinson',
    name: 'Nathan Levinson'
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '311 Bowes Road, Suite B4',
    addressLocality: 'Vaughan',
    addressRegion: 'Ontario',
    postalCode: 'L4K 3M6',
    addressCountry: 'CA'
  },
  telephone: '+1-833-666-3306',
  numberOfEmployees: {
    '@type': 'QuantitativeValue',
    minValue: 200
  },
  sameAs: [
    'https://www.facebook.com/p/Royal-York-Property-Management-61560067003999/',
    'https://www.instagram.com/royalyork.pm/',
    'https://www.threads.com/@royalyork.pm',
    'https://www.linkedin.com/company/royalyorkpropertymanagement',
    'https://x.com/RoyalYorkPM',
    'https://www.youtube.com/@royalyorkpropertymanagement',
    'https://www.tiktok.com/@royalyork.pm',
    'https://ca.pinterest.com/royalyorkpm/',
    'https://crunchbase.com/organization/royal-york-property-management'
  ],
  areaServed: [
    {
      '@type': 'Country',
      name: 'Canada'
    },
    {
      '@type': 'Country',
      name: 'United States'
    }
  ],
  knowsLanguage: ['en', 'fr', 'es', 'zh', 'hi', 'ar', 'pt', 'ko', 'ja', 'ru'],
  slogan: 'Redefining Property Management'
};

// JSON-LD Schema for Nathan Levinson
const founderSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://royalyorkfoundation.org/#nathan-levinson',
  name: 'Nathan Levinson',
  jobTitle: 'Founder & CEO',
  description: 'Nathan Levinson is the Founder and CEO of Royal York Property Management, Ontario\'s largest residential property management company. He also established the Royal York Property Management Foundation to support career development, scholarships, and community initiatives.',
  url: 'https://royalyorkpropertymanagement.ca/team-bio/nathan-levinson',
  image: 'https://royalyorkfoundation.org/images/nathan-levinson.jpg',
  worksFor: {
    '@type': 'Corporation',
    '@id': 'https://royalyorkpropertymanagement.ca/#organization',
    name: 'Royal York Property Management'
  },
  affiliation: {
    '@type': 'NGO',
    '@id': 'https://royalyorkfoundation.org/#organization',
    name: 'Royal York Property Management Foundation'
  },
  sameAs: [
    'https://ca.linkedin.com/in/nathan-levinson',
    'https://royalyorkpropertymanagement.ca/team-bio/nathan-levinson'
  ],
  alumniOf: {
    '@type': 'Organization',
    name: 'York University'
  },
  knowsAbout: ['Property Management', 'Real Estate', 'Entrepreneurship', 'Leadership']
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#0f1923" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="geo.region" content="CA-ON" />
        <meta name="geo.placename" content="Vaughan" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(foundationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(companySchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <div className="noise-overlay" aria-hidden="true"></div>
      </body>
    </html>
  );
}
