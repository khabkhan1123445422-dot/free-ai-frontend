import React from 'react';
import { 
  generateFAQSchema, 
  generateHowToSchema, 
  generateWebAppSchema,
  generateAggregateRatingSchema 
} from '@/lib/advanced-seo/schemas';

interface AdvancedSEOProps {
  toolName: string;
  toolDescription: string;
  toolUrlPath: string;
  category?: string;
  features?: string[];
  faqs?: { question: string; answer: string }[];
  howToSteps?: { name: string; text: string }[];
  rating?: { value: number; count: number };
}

/**
 * Super Advanced SEO Component
 * Drop this inside any Tool Page to instantly inject Google-optimized Structured Data.
 */
export function AdvancedSEO({
  toolName,
  toolDescription,
  toolUrlPath,
  category,
  features,
  faqs,
  howToSteps,
  rating
}: AdvancedSEOProps) {
  
  const schemas = [];

  // Always add WebApp Schema
  schemas.push(generateWebAppSchema({
    name: toolName,
    description: toolDescription,
    urlPath: toolUrlPath,
    category,
    features
  }));

  // Add FAQ Schema if FAQs are provided
  if (faqs && faqs.length > 0) {
    schemas.push(generateFAQSchema(faqs));
  }

  // Add HowTo Schema if Steps are provided
  if (howToSteps && howToSteps.length > 0) {
    schemas.push(generateHowToSchema({
      name: `How to use ${toolName}`,
      description: toolDescription,
      stepByStep: howToSteps
    }));
  }

  // Add Rating Schema if rating is provided
  if (rating) {
    schemas.push(generateAggregateRatingSchema({
      name: toolName,
      ratingValue: rating.value,
      reviewCount: rating.count
    }));
  }

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`advanced-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
