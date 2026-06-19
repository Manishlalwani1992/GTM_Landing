import { CampaignLandingPage } from './types';

export const MOCK_CAMPAIGN_PAGE: CampaignLandingPage = {
  slug: "ecom-headless-commerce-2026-05",
  campaignId: "sol-2026-05-ecom-headless",
  vertical: "Ecommerce / DTC",
  headline: "Headless Commerce for DTC Brands",
  subheadline: "How Solvative Helped [Client] Cut Page Load Time by 67% and Lift Conversion by 22%",
  heroImage: {
    url: "https://placehold.co/1200x630/1a1a2e/ffffff.png?text=Solvative+Headless+Commerce",
    alt: "Solvative Headless Commerce Architecture",
    width: 1200,
    height: 630
  },
  bodyCopy: {
    html: `
      <h2>The Problem with Monolithic Ecommerce Platforms</h2>
      <p>Modern DTC brands require blistering fast performance and total creative freedom. Monolithic platforms lock you into rigid templates, slow down page loads, and make omnichannel experiences nearly impossible to execute.</p>
      <h2>Our Approach</h2>
      <p>We architected a composable headless commerce solution that separates the frontend presentation layer from the backend logic, allowing unparalleled flexibility and performance.</p>
      <ul>
        <li>Next.js frontend with Edge caching</li>
        <li>GraphQL integration with existing inventory systems</li>
        <li>Sanity CMS for marketing agility</li>
        <li>Seamless checkout API integration</li>
      </ul>
      <h2>The Results</h2>
      <p>By moving to a headless architecture, we delivered a 67% reduction in median page load time and a 22% uplift in mobile conversion rate within the first 30 days of launch.</p>
    `,
    text: "Headless commerce results"
  },
  ctaText: "Book a Free Architecture Review",
  ctaUrl: "https://solvative.com/contact",
  formWebhookUrl: "https://n8n.solvative.internal/webhook/sol-2026-05-ecom-lead",
  seoTitle: "Headless Commerce for DTC Brands | Solvative",
  seoDescription: "Learn how Solvative helps DTC brands transition to headless commerce for faster page loads and higher conversions.",
  ogTitle: "Headless Commerce for DTC Brands | Solvative",
  ogDescription: "Learn how Solvative helps DTC brands transition to headless commerce for faster page loads and higher conversions.",
  ogImage: {
    url: "https://placehold.co/1200x630/1a1a2e/ffffff.png?text=Solvative+Headless+Commerce",
    width: 1200,
    height: 630
  },
  canonicalUrl: "https://www.solvative.com/campaigns/ecom-headless-commerce-2026-05",
  schemaType: "LandingPage"
};
