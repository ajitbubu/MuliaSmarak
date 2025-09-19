'use client';

import { useEffect } from 'react';
import { pageSEO } from '@/lib/seo';

interface SEOHeadProps {
  page: keyof typeof pageSEO;
  locale?: string;
  customTitle?: string;
  customDescription?: string;
}

export function SEOHead({ 
  page, 
  locale = 'en', 
  customTitle, 
  customDescription 
}: SEOHeadProps) {
  const seoData = pageSEO[page];
  const title = customTitle || seoData.title;
  const description = customDescription || seoData.description;
  const keywords = seoData.keywords.join(', ');
  const image = seoData.image;
  const url = `https://muliasmarak.org/${locale}${page === 'home' ? '' : `/${page}`}`;

  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = description;
      document.head.appendChild(meta);
    }

    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = keywords;
      document.head.appendChild(meta);
    }

    // Update Open Graph tags
    const updateOrCreateMeta = (property: string, content: string, isProperty = true) => {
      const selector = isProperty ? `meta[property="${property}"]` : `meta[name="${property}"]`;
      let meta = document.querySelector(selector);
      if (meta) {
        meta.setAttribute('content', content);
      } else {
        meta = document.createElement('meta');
        if (isProperty) {
          meta.setAttribute('property', property);
        } else {
          meta.setAttribute('name', property);
        }
        meta.setAttribute('content', content);
        document.head.appendChild(meta);
      }
    };

    // Open Graph
    updateOrCreateMeta('og:title', title);
    updateOrCreateMeta('og:description', description);
    updateOrCreateMeta('og:image', image);
    updateOrCreateMeta('og:url', url);
    updateOrCreateMeta('og:type', 'website');
    updateOrCreateMeta('og:site_name', 'MuliaSmarak');
    updateOrCreateMeta('og:locale', locale);

    // Twitter
    updateOrCreateMeta('twitter:card', 'summary_large_image', false);
    updateOrCreateMeta('twitter:title', title, false);
    updateOrCreateMeta('twitter:description', description, false);
    updateOrCreateMeta('twitter:image', image, false);
    updateOrCreateMeta('twitter:creator', '@muliasmarak', false);

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', url);
    } else {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', url);
      document.head.appendChild(canonical);
    }

    // Add structured data
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": title,
      "description": description,
      "url": url,
      "inLanguage": locale,
      "isPartOf": {
        "@type": "WebSite",
        "name": "MuliaSmarak",
        "url": "https://muliasmarak.org"
      },
      "about": {
        "@type": "Organization",
        "name": "MuliaSmarak Trust"
      }
    };

    let structuredDataScript = document.querySelector('script[type="application/ld+json"][data-page]') as HTMLScriptElement;
     if (structuredDataScript) {
       structuredDataScript.textContent = JSON.stringify(structuredData);
     } else {
       structuredDataScript = document.createElement('script') as HTMLScriptElement;
       structuredDataScript.type = 'application/ld+json';
       structuredDataScript.setAttribute('data-page', page);
       structuredDataScript.textContent = JSON.stringify(structuredData);
       document.head.appendChild(structuredDataScript);
     }
  }, [title, description, keywords, image, url, locale, page]);

  return null; // This component doesn't render anything
}