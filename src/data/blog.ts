import { IBlogPost } from '@/interfaces/blog.interface';
import AIChangingTheWorld from '@/content/blog/ai-is-changing-the-world';

// Newest first. To publish a post: add its body in src/content/blog and an entry here.
export const posts: IBlogPost[] = [
    {
        slug: 'ai-is-changing-the-world',
        title: 'How AI Is Changing the World and the Way We Build Software',
        excerpt: 'AI went from a research topic to a tool millions of people use every day. Here is what I have learned building AI agents into real products, and why the human side of engineering matters more than ever.',
        date: '2026-12-07',
        readTime: 6,
        tags: ['AI', 'Agents', 'Software Engineering', 'Future of Work'],
        coverUrl: '/assets/images/blog/ai-is-changing-the-world/cover.svg',
        Content: AIChangingTheWorld,
    },
];

export const getPost = (slug: string): IBlogPost | undefined => posts.find(p => p.slug === slug);

export const formatPostDate = (iso: string): string =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
