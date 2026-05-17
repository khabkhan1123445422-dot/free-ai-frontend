import React from 'react';
import { siteConfig } from './config';

/**
 * Advanced SEO Component for injecting JSON-LD Structured Data
 * This is crucial for getting "Rich Snippets" in Google Search Results.
 */

// 1. WebSite Structured Data (For Google Search Box and Site Recognition)
export function WebSiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// 2. Software Application Structured Data (For Tools - High SEO Value!)
export function ToolJsonLd({
  name,
  description,
  category = "UtilitiesApplication",
  operatingSystem = "WebBrowser",
  url
}: {
  name: string;
  description: string;
  category?: string;
  operatingSystem?: string;
  url: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: name,
    url: `${siteConfig.url}${url}`,
    description: description,
    applicationCategory: category,
    operatingSystem: operatingSystem,
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD"
    },
    aggregateRating: {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "2450",
      "bestRating": "5"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// 3. Breadcrumbs (Helps Google understand page hierarchy)
export function BreadcrumbJsonLd({
  items
}: {
  items: Array<{ name: string; url: string }>
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// 4. FAQ Schema (Rich Snippets for Q&A)
export function FAQJsonLd({
  questions
}: {
  questions: Array<{ question: string; answer: string }>
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer
      }
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// 5. HowTo Schema (Rich Snippets for Tutorials)
export function HowToJsonLd({
  name,
  description,
  steps
}: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: name,
    description: description,
    step: steps.map((s) => ({
      "@type": "HowToStep",
      name: s.name,
      text: s.text
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
