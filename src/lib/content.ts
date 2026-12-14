import { getCollection } from 'astro:content';

/** Drafts are visible in `npm run dev` and left out of the production build. */
const isPublished = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

/** Published posts, newest first. */
export async function getPosts() {
  const posts = await getCollection('posts', isPublished);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Published projects, sorted by `order` (lower comes first). */
export async function getProjects() {
  const projects = await getCollection('projects', isPublished);
  return projects.sort((a, b) => a.data.order - b.data.order);
}
