import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { siteAuthor, siteDescription } from '../data/siteContent';
import { getPublishedPosts, postHref } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();

  return rss({
    title: `${siteAuthor} — Articles`,
    description: siteDescription,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: postHref(post),
    })),
    customData: '<language>en</language>',
  });
}
