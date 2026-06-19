import React from 'react';
import { HygraphRichText } from '@/lib/types';

interface BodyContentProps {
  bodyCopy: HygraphRichText;
}

export function BodyContent({ bodyCopy }: BodyContentProps) {
  return (
    <section className="px-6 py-20 bg-surface-card/30 relative border-t border-b border-surface-border/50">
      <div className="container mx-auto">
        <div 
          className="max-w-3xl mx-auto prose prose-invert prose-lg prose-brand"
          dangerouslySetInnerHTML={{ __html: bodyCopy.html }}
        />
      </div>
    </section>
  );
}
