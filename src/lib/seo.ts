import { Metadata } from 'next'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article' | 'profile'
  locale?: string
}

export function generateSEO({
  title = 'MuliaSmarak - Mulia Sahu Memorial Scholarship',
  description = 'Empowering Education, Enriching Lives. Supporting underprivileged scholar students through educational scholarships.',
  keywords = ['scholarship', 'education', 'Odisha', 'students'],
  image = '/og-image.jpg',
  url = 'https://muliasmarak.org',
  type = 'website',
  locale = 'en'
}: SEOProps): Metadata {
  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type,
      url,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale,
      siteName: 'MuliaSmarak',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
      creator: '@muliasmarak',
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: url,
    },
  }
}

// Page-specific SEO configurations
export const pageSEO = {
  home: {
    title: 'Home - Empowering Education, Enriching Lives',
    description: 'MuliaSmarak Trust provides educational scholarships to underprivileged students in Bellaguntha block, Ganjam District, Odisha. Apply for scholarships and transform your future through education.',
    keywords: [
      'scholarship application', 'educational opportunities', 'student financial aid',
      'rural education support', 'Odisha scholarships', 'merit-based scholarships',
      'need-based financial assistance', 'academic excellence', 'community development'
    ],
    image: '/og-home.jpg',
  },
  scholarships: {
    title: 'Scholarships - Educational Opportunities for Students',
    description: 'Explore our comprehensive scholarship programs including merit-based, need-based, and special category scholarships for students in rural Odisha.',
    keywords: [
      'scholarship programs', 'merit scholarships', 'need-based aid', 'educational funding',
      'student grants', 'academic scholarships', 'financial assistance', 'education support'
    ],
    image: '/og-scholarships.jpg',
  },
  apply: {
    title: 'Apply for Scholarship - Start Your Educational Journey',
    description: 'Apply for MuliaSmarak scholarship programs. Simple application process for merit-based and need-based educational scholarships.',
    keywords: [
      'scholarship application', 'apply scholarship', 'student application form',
      'educational aid application', 'scholarship eligibility', 'application process'
    ],
    image: '/og-apply.jpg',
  },
  about: {
    title: 'About Us - Our Mission and Vision',
    description: 'Learn about MuliaSmarak Trust, our mission to empower education, and our commitment to supporting underprivileged students in rural Odisha.',
    keywords: [
      'about MuliaSmarak', 'educational trust', 'mission vision', 'Dr. Damodar Sahu',
      'Mulia Sahu memorial', 'educational philanthropy', 'community service'
    ],
    image: '/og-about.jpg',
  },
  contact: {
    title: 'Contact Us - Get in Touch',
    description: 'Contact MuliaSmarak Trust for scholarship inquiries, support, or general information. We are here to help you with your educational journey.',
    keywords: [
      'contact MuliaSmarak', 'scholarship inquiry', 'educational support',
      'trust contact', 'student help', 'scholarship assistance'
    ],
    image: '/og-contact.jpg',
  },
  blog: {
    title: 'Blog - Educational Insights and Success Stories',
    description: 'Read inspiring success stories, educational insights, and updates from MuliaSmarak Trust. Discover how education transforms lives.',
    keywords: [
      'education blog', 'success stories', 'student achievements', 'educational insights',
      'scholarship stories', 'academic success', 'educational transformation'
    ],
    image: '/og-blog.jpg',
  },
  alumni: {
    title: 'Alumni - Our Successful Scholars',
    description: 'Meet our successful alumni who have transformed their lives through education. Discover inspiring stories of academic and professional achievements.',
    keywords: [
      'MuliaSmarak alumni', 'successful scholars', 'student achievements',
      'educational success', 'career achievements', 'scholarship recipients'
    ],
    image: '/og-alumni.jpg',
  },
}

// Structured data generators
export function generateOrganizationSchema() {
  return {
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
    ]
  }
}

export function generateScholarshipSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "MuliaSmarak Trust",
    "description": "Educational trust providing scholarships to underprivileged students",
    "offers": {
      "@type": "Offer",
      "name": "Educational Scholarship",
      "description": "Merit-based and need-based scholarships for students",
      "category": "Education",
      "eligibility": "Students from Bellaguntha block, Ganjam District, Odisha"
    }
  }
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  }
}