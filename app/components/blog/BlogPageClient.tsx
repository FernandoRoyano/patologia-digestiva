'use client';

import { useState } from 'react';
import type { SanityPost, SanityCategory } from '@/app/types/sanity';
import { ArticleCard } from '@/app/components/blog/ArticleCard';
import { CategoryFilter } from '@/app/components/blog/CategoryFilter';
import styles from '@/app/styles/blog.module.css';

type BlogPageClientProps = {
  posts: SanityPost[];
  categories: SanityCategory[];
};

export function BlogPageClient({ posts, categories }: BlogPageClientProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredPosts = activeCategory
    ? posts.filter((post) => post.category?.slug?.current === activeCategory)
    : posts;

  return (
    <div className={styles.page}>
      <header className="wrap lead">
        <p className="kicker">Blog</p>
        <h1>Artículos sobre salud digestiva</h1>
      </header>

      {categories.length > 1 && <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />}

      {filteredPosts.length > 0 ? (
        <div className={styles.grid}>
          {filteredPosts.map((post) => (
            <ArticleCard key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <h2>No hay artículos disponibles</h2>
          {activeCategory && <p>Prueba con otra categoría o vuelve a «Todos».</p>}
        </div>
      )}
    </div>
  );
}
