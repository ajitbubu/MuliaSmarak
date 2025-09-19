import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Header } from '@/components/header'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { locales } from '@/i18n'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'MuliaSmarak - Mulia Sahu Memorial Scholarship',
    template: '%s | MuliaSmarak'
  },
  description: 'Empowering Education, Enriching Lives. Supporting underprivileged scholar students in Bellaguntha block, Ganjam District, Odisha through educational scholarships and opportunities.',
  keywords: [
    'scholarship', 'education', 'Odisha', 'Bellaguntha', 'Ganjam', 'memorial', 
    'students', 'underprivileged', 'educational support', 'rural education',
    'Mulia Sahu', 'Dr. Damodar Sahu', 'educational trust', 'student aid',
    'academic excellence', 'community development', 'social impact'
  ],
  authors: [{ name: 'Dr. Damodar Sahu', url: 'https://muliasmarak.org' }],
  creator: 'MuliaSmarak Trust',
  publisher: 'MuliaSmarak Trust',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://muliasmarak.org',
    siteName: 'MuliaSmarak',
    title: 'MuliaSmarak - Mulia Sahu Memorial Scholarship',
    description: 'Supporting underprivileged scholar students through educational scholarships and opportunities in rural Odisha.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MuliaSmarak - Empowering Education',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MuliaSmarak - Mulia Sahu Memorial Scholarship',
    description: 'Supporting underprivileged scholar students through educational scholarships',
    images: ['/og-image.jpg'],
    creator: '@MuliaSmarak',
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
  alternates: {
    canonical: 'https://muliasmarak.org',
    languages: {
      'en-US': 'https://muliasmarak.org/en',
      'hi-IN': 'https://muliasmarak.org/hi',
      'or-IN': 'https://muliasmarak.org/od',
    },
  },
  category: 'Education',
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  const messages = await getMessages();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MuliaSmarak Trust",
    "alternateName": "Mulia Sahu Memorial Scholarship",
    "url": "https://muliasmarak.org",
    "logo": "https://muliasmarak.org/logo.png",
    "description": "Educational trust supporting underprivileged scholar students in Bellaguntha block, Ganjam District, Odisha through scholarships and opportunities.",
    "foundingDate": "2020",
    "founder": {
      "@type": "Person",
      "name": "Dr. Damodar Sahu"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Mulia Smarak Trust",
      "addressLocality": "Bhubaneswar",
      "addressRegion": "Odisha",
      "postalCode": "751001",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-98765-43210",
      "contactType": "customer service",
      "email": "muliasmarak@gmail.com"
    },
    "sameAs": [
      "https://www.facebook.com/MuliaSmarak",
      "https://x.com/MuliaSmarak",
      "https://instagram.com/muliasmarak",
      "https://www.linkedin.com/company/muliasmarak/posts/?feedView=all"
    ],
    "areaServed": {
      "@type": "Place",
      "name": "Bellaguntha Block, Ganjam District, Odisha, India"
    },
    "knowsAbout": [
      "Education",
      "Scholarships",
      "Student Support",
      "Rural Development",
      "Community Service"
    ]
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <link rel="canonical" href={`https://muliasmarak.org/${locale}`} />
        <meta name="theme-color" content="#2563eb" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}