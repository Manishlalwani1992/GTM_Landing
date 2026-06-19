import { CampaignLandingPage } from './types';
import { MOCK_CAMPAIGN_PAGE } from './mock-data';

export async function getPageBySlug(slug: string): Promise<CampaignLandingPage | null> {
  const query = `
    query GetCampaignLandingPage($slug: String!) {
      campaignLandingPage(where: { slug: $slug }) {
        slug
        campaignId
        vertical
        headline
        subheadline
        bodyCopy {
          html
          text
        }
        ctaText
        ctaUrl
        formWebhookUrl
        seoTitle
        seoDescription
        ogTitle
        ogDescription
        canonicalUrl
        schemaType
        heroImage {
          url
          width
          height
        }
        ogImage {
          url
          width
          height
        }
      }
    }
  `;

  if (!process.env.HYGRAPH_ENDPOINT || !process.env.HYGRAPH_TOKEN) {
    console.warn("Missing HYGRAPH_ENDPOINT or HYGRAPH_TOKEN. Falling back to mock data.");
    if (slug === MOCK_CAMPAIGN_PAGE.slug) {
      return MOCK_CAMPAIGN_PAGE;
    }
    return null;
  }

  try {
    const response = await fetch(process.env.HYGRAPH_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.HYGRAPH_TOKEN}`,
      },
      body: JSON.stringify({
        query,
        variables: { slug },
      }),
      next: { revalidate: 60 }, // ISR: revalidate every 60s
    });

    const json = await response.json();

    if (json.errors) {
      console.error('Hygraph GraphQL Errors:', json.errors);
      return null;
    }

    return json.data?.campaignLandingPage as CampaignLandingPage | null;
  } catch (error) {
    console.error('Error fetching from Hygraph:', error);
    return null;
  }
}

export async function getAllSlugs(): Promise<string[]> {
  const query = `
    query GetAllCampaignSlugs {
      campaignLandingPages {
        slug
      }
    }
  `;

  if (!process.env.HYGRAPH_ENDPOINT || !process.env.HYGRAPH_TOKEN) {
    return [MOCK_CAMPAIGN_PAGE.slug];
  }

  try {
    const response = await fetch(process.env.HYGRAPH_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.HYGRAPH_TOKEN}`,
      },
      body: JSON.stringify({ query }),
      next: { revalidate: 60 },
    });

    const json = await response.json();
    
    if (json.errors || !json.data?.campaignLandingPages) {
      return [MOCK_CAMPAIGN_PAGE.slug];
    }

    return json.data.campaignLandingPages.map((page: { slug: string }) => page.slug);
  } catch (error) {
    console.error('Error fetching slugs from Hygraph:', error);
    return [MOCK_CAMPAIGN_PAGE.slug];
  }
}
