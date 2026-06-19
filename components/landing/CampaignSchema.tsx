import React from 'react';
import Script from 'next/script';
import { CampaignLandingPage } from '@/lib/types';

interface CampaignSchemaProps {
  page: CampaignLandingPage;
}

export function CampaignSchema({ page }: CampaignSchemaProps) {
  const schemaType = page.schemaType === 'Article' ? 'Article' : 'WebPage';
  
  const schema = {
    "@context": "https://schema.org",
    "@type": schemaType,
    "name": page.seoTitle,
    "description": page.seoDescription,
    "url": page.canonicalUrl,
    "image": page.ogImage?.url,
    "publisher": {
      "@type": "Organization",
      "name": "Solvative",
      "url": "https://www.solvative.com"
    }
  };

  return (
    <Script
      id="campaign-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
