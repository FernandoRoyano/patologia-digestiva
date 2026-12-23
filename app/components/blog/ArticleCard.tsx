'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { SanityPost } from '@/app/types/sanity';
import { urlFor } from '@/sanity/lib/image';
import styles from '@/app/styles/blog.module.css';

type ArticleCardProps = {
  post: SanityPost;
};

export function ArticleCard({ post }: ArticleCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const categoryColor = 'var(--forest)';
  const categoryTitle = post.category?.title || 'Sin categoría';
  const postSlug = post.slug?.current || '';

  return (
    <article className={styles.card}>
      <Link href={`/blog/${postSlug}`} className={styles.cardLink}>
        {post.image && <div className={styles.imageWrapper}>
            <Image
              src={urlFor(post.image).width(600).height(400).url()}
              alt={post.image.alt || post.title}
              fill
              className={styles.cardImage}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
        </div>}
        <div className={styles.cardContent}>
          <span
            className={styles.categoryBadge}
            style={{ backgroundColor: categoryColor, position: 'static', alignSelf: 'start' }}
          >
            {categoryTitle}
          </span>
          <time className={styles.date}>{formattedDate}</time>
          <h2 className={styles.cardTitle}>{post.title}</h2>
          <p className={styles.cardDescription}>{post.description}</p>
          <span className={styles.readMore}>Leer artículo</span>
        </div>
      </Link>
    </article>
  );
}
