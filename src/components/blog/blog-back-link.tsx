'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { categoryOrder, type BlogCategory } from '@/types/blog';

export function BlogBackLink() {
  const [category, setCategory] = useState<BlogCategory>();

  useEffect(() => {
    if (!document.referrer) return;
    const referrer = new URL(document.referrer);
    if (referrer.origin !== window.location.origin || referrer.pathname.replace(/\/$/, '') !== '/blog') return;
    setCategory(categoryOrder.find(item => item === referrer.searchParams.get('category')));
  }, []);

  return (
    <Link
      href={{ pathname: '/blog', query: category ? { category } : undefined }}
      className="mb-3 inline-flex min-h-11 items-center gap-1.5 text-sm text-secondary hover:text-primary"
    >
      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      목록으로
    </Link>
  );
}
