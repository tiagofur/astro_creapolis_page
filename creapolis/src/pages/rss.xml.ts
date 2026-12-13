import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts } from '../utils/post';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();

  // Sort by pubDate descending, take the latest 50
  const sorted = posts
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
    .slice(0, 50);

  return rss({
    title: 'Blog — Creapolis',
    description:
      'Artículos sobre desarrollo de software, tecnología y mejores prácticas.',
    site: context.site!,
    items: sorted.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      // Use canonical URL: /es/blog/slug (Spanish is the default locale)
      link: `/es/blog/${post.id}/`,
    })),
    customData: '<language>es</language>',
  });
}
