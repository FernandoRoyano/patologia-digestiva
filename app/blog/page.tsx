import { safeFetch } from '@/sanity/lib/client';
import { categoriesQuery } from '@/sanity/lib/queries';
import { articles } from './articles';
import { seo } from '../site';
import { BlogPageClient } from '@/app/components/blog/BlogPageClient';
import type { SanityCategory } from '@/app/types/sanity';
export const metadata = seo("/blog", "Blog de nutrición y salud digestiva", "Artículos sobre alimentación, colitis ulcerosa y salud digestiva con fuentes para ampliar información.");

export const revalidate = 60; // Revalidar cada 60 segundos

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([
    articles(),
    safeFetch<SanityCategory[]>(categoriesQuery),
  ]);

  return (
    <BlogPageClient
      posts={posts || []}
      categories={categories || []}
    />
  );
}
