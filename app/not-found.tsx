import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <h2 className="text-4xl font-display font-bold mb-4">Campaign not found</h2>
      <p className="text-surface-muted mb-8 max-w-md">
        We couldn't find the page you're looking for. The campaign may have ended or the link might be broken.
      </p>
      <Link 
        href="https://www.solvative.com" 
        className="px-6 py-3 bg-brand-400 hover:bg-brand-600 text-white rounded-lg transition-colors font-medium"
      >
        Return to Solvative.com
      </Link>
    </div>
  );
}
