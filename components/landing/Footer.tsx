import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-8 bg-surface border-t border-surface-border/50 text-center">
      <div className="container mx-auto px-4 flex flex-col items-center justify-center space-y-4">
        <p className="text-surface-muted text-sm">
          &copy; 2026 Solvative. All rights reserved.
        </p>
        <div className="flex space-x-6 text-sm">
          <Link href="#" className="text-surface-muted hover:text-brand-400 transition-colors">
            Privacy Policy
          </Link>
          <Link href="https://solvative.com/contact" className="text-surface-muted hover:text-brand-400 transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
