import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPageBySlug, getAllSlugs } from '@/lib/hygraph';
import { 
  HeroSection, 
  BodyContent, 
  LeadCaptureForm, 
  CampaignSchema,
  Header,
  SocialProof,
  Footer
} from '@/components/landing';

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ 
  params 
}: { 
  params: { slug: string } 
}): Promise<Metadata> {
  const page = await getPageBySlug(params.slug);
  
  if (!page) {
    return {};
  }

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: {
      canonical: page.canonicalUrl,
    },
    openGraph: {
      title: page.ogTitle,
      description: page.ogDescription,
      url: page.canonicalUrl,
      type: 'website',
      images: page.ogImage ? [
        {
          url: page.ogImage.url,
          width: page.ogImage.width,
          height: page.ogImage.height,
        },
      ] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: page.ogTitle,
      description: page.ogDescription,
      images: page.ogImage ? [page.ogImage.url] : undefined,
    },
  };
}

export default async function CampaignPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const page = await getPageBySlug(params.slug);

  if (!page) {
    notFound();
  }

  // Extract UTM parameters safely handling arrays
  const getParam = (key: string) => {
    const val = searchParams[key];
    return Array.isArray(val) ? val[0] : val;
  };

  const utmSource = getParam('utm_source');
  const utmMedium = getParam('utm_medium');
  const utmCampaign = getParam('utm_campaign');
  const utmContent = getParam('utm_content');

  return (
    <main role="main">
      <CampaignSchema page={page} />
      <Header />
      <HeroSection 
        headline={page.headline}
        subheadline={page.subheadline}
        heroImage={page.heroImage}
        ctaText={page.ctaText}
        ctaUrl={page.ctaUrl}
        vertical={page.vertical}
      />
      <SocialProof />
      <BodyContent bodyCopy={page.bodyCopy} />
      <LeadCaptureForm 
        formWebhookUrl={page.formWebhookUrl}
        campaignId={page.campaignId}
        vertical={page.vertical}
        pageSlug={page.slug}
        utmSource={utmSource}
        utmMedium={utmMedium}
        utmCampaign={utmCampaign}
        utmContent={utmContent}
      />
      <Footer />
    </main>
  );
}
