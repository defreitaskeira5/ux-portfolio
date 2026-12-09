import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './ui';

export type Project = CollectionEntry<'projects'> & { slug: string };

// Projects for one language, in the manual Work order. Entry ids look like "en/shark".
export async function getProjects(lang: Lang): Promise<Project[]> {
  const entries = await getCollection('projects', (entry) => entry.id.startsWith(`${lang}/`));
  return entries
    .map((entry) => ({ ...entry, slug: entry.id.split('/')[1] }))
    .sort((a, b) => a.data.order - b.data.order);
}
