import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const notes = (await getCollection('notes')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );
  return rss({
    title: "Sam's Digital Garden",
    description: 'Sam 的数字花园：AI 观察、服务器折腾、小项目。',
    site: context.site ?? 'https://samdigitalgarden.com',
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.description,
      pubDate: note.data.date,
      link: `/notes/${note.id}/`,
    })),
    customData: '<language>zh-CN</language>',
  });
}
