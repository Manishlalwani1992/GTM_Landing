export type Vertical =
  | 'Ecommerce / DTC'
  | 'B2B SaaS'
  | 'Publishing / Media'
  | 'Manufacturing'
  | 'Professional Services'
  | 'Other';

export type SchemaType = 'WebPage' | 'LandingPage' | 'Article';

export interface HygraphRichText {
  html: string;
  text: string;
  markdown?: string;
}

export interface CampaignLandingPage {
  // Identity
  slug: string;
  campaignId: string;
  vertical: Vertical;

  // Hero
  headline: string;
  subheadline: string;
  heroImage: {
    url: string;
    alt: string;
    width: number;
    height: number;
  };

  // Body
  bodyCopy: HygraphRichText;

  // CTA
  ctaText: string;
  ctaUrl: string;

  // Form webhook
  formWebhookUrl: string;

  // SEO
  seoTitle: string;
  seoDescription: string;

  // Open Graph
  ogTitle: string;
  ogDescription: string;
  ogImage: {
    url: string;
    width: number;
    height: number;
  };

  // Canonical + Schema
  canonicalUrl: string;
  schemaType: SchemaType;
}

export interface LeadCapturePayload {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  jobTitle: string;
  message?: string;
  // UTM fields auto-populated from URL params
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  // Campaign attribution
  campaignId: string;
  vertical: Vertical;
  pageSlug: string;
  submittedAt: string;
}
