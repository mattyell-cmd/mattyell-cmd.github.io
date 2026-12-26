import { getCollection } from 'astro:content';

// Details used across the whole site. Change them here once.
export const site = {
  name: 'Matthew Elliott',
  // The top of every page shows this, and it grows into your full name when pointed at.
  short: 'Matt',
  description: 'I’m studying cognitive science and AI with an interest in AI safety. I want to understand the human mind and whether we’re creating digital minds.',
  email: 'hello@matthew-elliott.co.uk',
  github: 'https://github.com/mattyell-cmd',
  linkedin: 'https://www.linkedin.com/in/mattelliott02/',
  // Linked from the top of the Blog page. Leave it empty to hide the link.
  substack: 'https://matthewelliott.substack.com',
};

// Drafts show up with `npm run dev` but are never in the published build.
export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export async function entries(name: 'work' | 'blog') {
  const all = await getCollection(name, ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const month = (d: Date) => d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
export const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
