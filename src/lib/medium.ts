import type { Loader } from 'astro/loaders';

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .trim();

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
};

const excerptFrom = (html: string, max = 180) => {
  const text = html.replace(/<figure[\s\S]*?<\/figure>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > max ? text.slice(0, max).replace(/\s+\S*$/, '') + '…' : text;
};

/**
 * Fetches a Medium RSS feed at build time. If the feed can't be reached
 * (offline, rate-limited, Medium changes), the collection is simply empty
 * and the site still builds — the nav link to the blog always works.
 */
export function mediumLoader(feedUrl: string, limit = 6): Loader {
  return {
    name: 'medium-rss',
    load: async ({ store, logger, parseData, generateDigest }) => {
      let xml = '';
      try {
        const res = await fetch(feedUrl, {
          headers: { 'user-agent': 'astro-site-build (+https://werewolf-65.github.io)' },
          signal: AbortSignal.timeout(10_000),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        xml = await res.text();
      } catch (err) {
        logger.warn(`Couldn't fetch Medium feed (${(err as Error).message}); blog previews will be hidden.`);
        return;
      }
      store.clear();
      const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, limit);
      for (const [, item] of items) {
        const link = tag(item, 'link').split('?')[0];
        const raw = {
          title: tag(item, 'title'),
          link,
          date: tag(item, 'pubDate'),
          excerpt: excerptFrom(tag(item, 'content:encoded')),
          categories: [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].map((m) => decode(m[1])),
        };
        const id = link.split('/').pop() || link;
        const data = await parseData({ id, data: raw });
        store.set({ id, data, digest: generateDigest(raw) });
      }
      logger.info(`Loaded ${items.length} posts from Medium.`);
    },
  };
}
