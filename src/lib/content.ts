import { getCollection } from 'astro:content';
import { byDateDesc } from './format';

const isProd = import.meta.env.PROD;
const visible = ({ data }: { data: { draft?: boolean } }) => !(isProd && data.draft);

export const getPoems = async () => (await getCollection('poems', visible)).sort(byDateDesc);
// export const getStories = async () => (await getCollection('travel', visible)).sort(byDateDesc);
export const getJournal = async () => (await getCollection('journal', visible)).sort(byDateDesc);
export const getAlbums = async () => (await getCollection('photography')).sort(byDateDesc);

/** Songs dated today or earlier, newest first. Future-dated songs stay queued. */
export const getSongs = async () => {
  const now = Date.now();
  return (await getCollection('sotd')).filter((s) => s.data.date.valueOf() <= now).sort(byDateDesc);
};
