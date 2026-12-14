import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. */
export const getPublishedPosts = async (): Promise<Post[]> =>
  (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

/**
 * The one date format of the site: "Dec 11, 2026".
 * Frontmatter dates are parsed as UTC midnight, so format them in UTC too,
 * or a build in a timezone west of UTC shows the day before.
 */
export const formatDate = (date: Date): string =>
  date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

export const postHref = (post: Post): string => `/articles/${post.slug}`;
