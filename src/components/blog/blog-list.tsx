'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { BLOG_PAGE_SIZE, BlogCardMeta, BlogCategory, categoryLabels, categoryOrder } from '@/types/blog';
import { BlogCard } from './blog-card';

interface BlogListProps {
  initialPosts: BlogCardMeta[];
  totalCount: number;
}

export function BlogList({ initialPosts, totalCount }: BlogListProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'all'>('all');
  const [posts, setPosts] = useState<BlogCardMeta[]>(initialPosts);
  const [visibleCount, setVisibleCount] = useState(BLOG_PAGE_SIZE);
  const loadedAll = useRef(initialPosts.length >= totalCount);
  const loading = useRef(false);

  // 전체 목록이 필요한 첫 시점(카테고리 필터·더보기)에 한 번만 정적 JSON 로드
  const ensureAllPosts = useCallback(async () => {
    if (loadedAll.current || loading.current) return;
    loading.current = true;
    try {
      const res = await fetch('/blog-index.json');
      if (res.ok) {
        setPosts(await res.json());
        loadedAll.current = true;
      }
    } finally {
      loading.current = false;
    }
  }, []);

  useEffect(() => {
    const readCategory = () => {
      const value = new URL(window.location.href).searchParams.get('category');
      const category = categoryOrder.find(item => item === value) ?? 'all';
      setSelectedCategory(category);
      if (category !== 'all') void ensureAllPosts();
    };
    readCategory();
    window.addEventListener('popstate', readCategory);
    return () => window.removeEventListener('popstate', readCategory);
  }, [ensureAllPosts]);

  const selectCategory = (category: BlogCategory | 'all') => {
    const url = new URL(window.location.href);
    if (category === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
    setSelectedCategory(category);
    setVisibleCount(BLOG_PAGE_SIZE);
    if (category !== 'all') void ensureAllPosts();
  };

  const filteredPosts =
    selectedCategory === 'all' ? posts : posts.filter((post) => post.category === selectedCategory);
  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length || !loadedAll.current;

  const showMore = async () => {
    await ensureAllPosts();
    setVisibleCount((n) => n + BLOG_PAGE_SIZE);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[4px] border border-[var(--accent-line)] bg-white/82 p-3 backdrop-blur">
        <div role="group" aria-label="글 주제" className="flex items-center gap-1 overflow-x-auto">
        <button
          aria-pressed={selectedCategory === 'all'}
          onClick={() => selectCategory('all')}
          className={`shrink-0 rounded-[4px] px-3 py-3 text-sm font-semibold transition-colors relative ${
            selectedCategory === 'all'
              ? 'bg-[var(--navy)] text-background'
              : 'border border-border text-secondary hover:bg-[var(--accent-soft)] hover:text-primary'
          }`}
        >
          전체
        </button>
        {categoryOrder.map((category) => (
          <button
            key={category}
            aria-pressed={selectedCategory === category}
            onClick={() => selectCategory(category)}
            className={`shrink-0 rounded-[4px] px-3 py-3 text-sm font-semibold transition-colors relative ${
              selectedCategory === category
                ? 'bg-[var(--navy)] text-background'
                : 'border border-border text-secondary hover:bg-[var(--accent-soft)] hover:text-primary'
            }`}
          >
            {categoryLabels[category]}
          </button>
        ))}
        </div>
      </div>

      {visiblePosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visiblePosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-gray-400 text-lg">아직 포스트가 없습니다.</p>
        </div>
      )}

      {hasMore && (
        <div className="text-center">
          <button
            onClick={() => void showMore()}
            className="rounded-full border border-[var(--accent-line)] bg-white/82 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-700"
          >
            더 보기
          </button>
        </div>
      )}
    </div>
  );
}
