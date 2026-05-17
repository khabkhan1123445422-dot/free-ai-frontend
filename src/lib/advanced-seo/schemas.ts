/**
 * Advanced SEO Schema Generators
 * These JSON-LD schemas give you "Rich Snippets" (special blocks) in Google Search Results.
 */

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://freeaiconversion.com',
  name: 'Free AI Conversion'
};

// 1. FAQ Schema (Incredibly powerful for getting high rankings)
// Usage: Add to tool pages that have a Frequently Asked Questions section
export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

// 2. How-To Schema (Perfect for conversion tools: "How to convert PDF to Word")
// Usage: Gives you a step-by-step rich snippet in Google
export function generateHowToSchema({
  name,
  description,
  stepByStep
}: {
  name: string;
  description: string;
  stepByStep: { name: string; text: string; image?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": name,
    "description": description,
    "step": stepByStep.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text,
      ...(step.image && { "image": step.image })
    }))
  };
}

// 3. WebApp Schema (Tells Google this is an interactive app, not just an article)
export function generateWebAppSchema({
  name,
  description,
  urlPath,
  category = "UtilitiesApplication",
  features = []
}: {
  name: string;
  description: string;
  urlPath: string;
  category?: string;
  features?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": name,
    "url": `${siteConfig.url}${urlPath}`,
    "description": description,
    "applicationCategory": category,
    "operatingSystem": "All",
    "browserRequirements": "Requires JavaScript",
    "featureList": features,
    "offers": {
      "@type": "Offer",
      "price": "0.00",
      "priceCurrency": "USD"
    }
  };
}

// 4. Rating/Review Schema (Boosts click-through rates by showing stars in search)
export function generateAggregateRatingSchema({
  name,
  ratingValue,
  reviewCount
}: {
  name: string;
  ratingValue: number;
  reviewCount: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product", // Google prefers Product or SoftwareApplication for ratings
    "name": name,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": ratingValue.toFixed(1),
      "bestRating": "5",
      "ratingCount": reviewCount.toString()
    }
  };
}
