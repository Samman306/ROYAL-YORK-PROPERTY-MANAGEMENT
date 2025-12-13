import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nathan Levinson Foundation | Building Tomorrow\'s Leaders Today',
  description: 'The Nathan Levinson Foundation invests in youth entrepreneurship, education, and community development — creating pathways for ambitious young people to achieve their potential. Founded by Nathan Levinson, CEO of Royal York Property Management.',
  keywords: 'Nathan Levinson, foundation, youth entrepreneurship, scholarships, grants, community development, Toronto, Royal York Property Management, mentorship, young founders',
  authors: [{ name: 'Nathan Levinson Foundation' }],
  creator: 'Nathan Levinson Foundation',
  publisher: 'Nathan Levinson Foundation',
  metadataBase: new URL('https://nathanlevinsonfoundation.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://nathanlevinsonfoundation.com',
    title: 'Nathan Levinson Foundation | Building Tomorrow\'s Leaders Today',
    description: 'The Nathan Levinson Foundation invests in youth entrepreneurship, education, and community development — creating pathways for ambitious young people to achieve their potential.',
    siteName: 'Nathan Levinson Foundation',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Nathan Levinson Foundation - Building Tomorrow\'s Leaders Today',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nathan Levinson Foundation | Building Tomorrow\'s Leaders Today',
    description: 'Investing in youth entrepreneurship, education, and community development.',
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
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <div id="main-content">
          {children}
        </div>
        <Footer />
        <div className="noise-overlay" aria-hidden="true"></div>
      </body>
    </html>
  );
}
