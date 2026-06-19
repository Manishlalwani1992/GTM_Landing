const { loadEnvConfig } = require('@next/env')
loadEnvConfig(process.cwd())

const query = `
    query GetCampaignLandingPage($slug: String!) {
      campaignLandingPage(where: { slug: $slug }) {
        headline
        bodyCopy { text }
      }
    }
`;

fetch(process.env.HYGRAPH_ENDPOINT, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.env.HYGRAPH_TOKEN}`,
  },
  body: JSON.stringify({ query, variables: { slug: 'ai-agents-customer-support' } }),
})
  .then(r => r.json())
  .then(j => console.log(JSON.stringify(j, null, 2)))
  .catch(console.error);
