import { redirect } from 'next/navigation';
import { getAllSlugs } from '@/lib/hygraph';

export default async function Home() {
  const slugs = await getAllSlugs();
  
  if (slugs.length > 0) {
    redirect(`/campaigns/${slugs[0]}`);
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface text-white">
      <h1 className="text-2xl">No campaigns found. Please create one in Hygraph.</h1>
    </div>
  );
}
