import { getCollection } from 'astro:content';

export async function getServices() {
  const all = await getCollection('services', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}
