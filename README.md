# Solvative Agentic GTM Campaign Engine

This is the Phase 1 frontend for the Solvative Agentic GTM Campaign Engine. It serves as a modern, high-converting, CMS-driven landing page template built with Next.js 14 (App Router), Tailwind CSS, and TypeScript.

The goal of Phase 1 is to validate the frontend component structure, SEO metadata, JSON-LD schemas, UI polish, and lead capture logic using **mock data**. In Phase 2, this will be fully wired up to a headless Hygraph CMS and automated by n8n agents.

## 🚀 Tech Stack & UI

- **Framework:** Next.js 14 (App Router for Server Components + Static Site Generation)
- **Language:** TypeScript (Strictly typed to mirror the upcoming Hygraph GraphQL schema)
- **Styling:** Tailwind CSS (Custom brand tokens, dark mode, typography plugin)
- **UI Components:** Completely custom-built UI (No external libraries). Includes:
  - **Header & Footer:** Minimalist navigation with backdrop blurs.
  - **HeroSection:** High-impact hero with a CSS background image overlay, teal radial gradient glow, dot-grid pattern, and a bouncing scroll chevron.
  - **SocialProof:** A dedicated "Trusted By" strip to boost conversion.
  - **BodyContent:** Tailwind Typography (`prose`) wrapped rich text container optimized for readability.
  - **LeadCaptureForm:** Clean, visually distinct input fields with client-side validation, error handling, loading states, and UTM param passthrough.

## 💻 Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **View the project:**
   Open [http://localhost:3000](http://localhost:3000) in your browser. 
   - In development, the homepage `/` automatically redirects to the mock campaign at `/campaigns/ecom-headless-commerce-2026-05`.
   - Test the form by submitting it—it simulates a network delay and logs the mock payload (including any appended UTM query parameters) to your browser console.

## 🏗️ Phase 2 Upgrade Path

To transition this project from Phase 1 (Mock) to Phase 2 (Production Agentic Pipeline), follow these required steps:

### 1. Hygraph GraphQL Integration
The `lib/hygraph.ts` file currently returns static mock data. 
- Delete the mock data returns in `getPageBySlug` and `getAllSlugs`.
- Uncomment the actual `fetch` implementations inside that file to query the real Hygraph API.
- Ensure the requested fields match the `CampaignLandingPage` schema defined in `lib/types.ts`.

### 2. Environment Variables
Copy `.env.local.example` to a new `.env.local` file and populate it with your real credentials:
```env
NEXT_PUBLIC_SITE_URL=https://campaigns.solvative.com
HYGRAPH_ENDPOINT=https://api-[REGION].hygraph.com/v2/[PROJECT]/master
HYGRAPH_TOKEN=your_permanent_auth_token
```

### 3. Deploy Automation (Mandatory Infrastructure)
Because this uses Next.js static site generation (SSG) for blistering fast load times:
1. You must configure a **Webhook in Hygraph** that triggers whenever a `CampaignLandingPage` entry status changes from `DRAFT` to `PUBLISHED`.
2. Point this webhook to your Vercel or Cloudflare Pages **Deploy Hook URL**.
3. When the n8n Agent approves and publishes a new campaign in Hygraph, this webhook will fire, causing Next.js to rebuild the site and generate the new `/campaigns/[slug]` static route automatically.

### 4. Form Webhook
The `LeadCaptureForm` currently mocks submission if `NODE_ENV === 'development'`. 
- When the app is built for production, the form will attempt a real `POST` request to the `formWebhookUrl` returned by the CMS.
- Ensure the CMS entry provides the correct n8n webhook URL for the Agent handling inbound leads.

## 📈 SEO & Tracking

- **Metadata:** Dynamic generation of Title, Description, OpenGraph, and Twitter cards based on the CMS payload.
- **JSON-LD:** A dedicated `<CampaignSchema />` component injects `WebPage` structured data into the `<head>`.
- **UTM Capture:** URL search parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`) are natively parsed in the Server Component and passed seamlessly into the client form's submission payload.
