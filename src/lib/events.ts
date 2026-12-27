import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';

export async function getEvents(lang: Lang) {
  const all = await getCollection('events', ({ id }) => id.startsWith(`${lang}/`));
  return all
    .map((e) => ({ ...e, slug: e.id.split('/').slice(1).join('/') }))
    .sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
}
