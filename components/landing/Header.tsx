import React from 'react';
import Link from 'next/link';
import { Button } from '../ui';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-md z-50 flex items-center border-b border-surface-border/50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="font-display font-bold text-xl text-brand-400 tracking-tight">
          Solvative
        </Link>
        <Button href="#lead-capture" variant="secondary" className="px-4 py-2 text-sm h-auto">
          Book Review
        </Button>
      </div>
    </header>
  );
}
