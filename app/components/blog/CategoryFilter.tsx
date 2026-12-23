'use client';

import type { SanityCategory } from '@/app/types/sanity';
import styles from '@/app/styles/blog.module.css';

type CategoryFilterProps = {
  categories: SanityCategory[];
  activeCategory: string | null;
  onCategoryChange: (categorySlug: string | null) => void;
};

export function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className={styles.filterContainer}>
      <button aria-pressed={!activeCategory}
        className={`${styles.filterButton} ${activeCategory === null ? styles.filterActive : ''}`}
        onClick={() => onCategoryChange(null)}
      >
        Todos
      </button>
      {categories.map((category) => {
        const categorySlug = category.slug?.current || '';
        const isActive = activeCategory === categorySlug;

        return (
          <button aria-pressed={isActive}
            key={category._id}
            className={`${styles.filterButton} ${isActive ? styles.filterActive : ''}`}
            onClick={() => onCategoryChange(categorySlug)}
          >
            {category.title}
          </button>
        );
      })}
    </div>
  );
}
