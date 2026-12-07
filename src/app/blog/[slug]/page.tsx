import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts, getPost, formatPostDate } from '@/data/blog';
import '../_blog.style.scss';

interface Props {
    params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => posts.map(p => ({ slug: p.slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
    const post = getPost((await params).slug);
    if (!post) return {};
    return {
        title: post.title,
        description: post.excerpt,
        openGraph: { title: post.title, description: post.excerpt, type: 'article', publishedTime: post.date },
    };
};

const BlogPostPage = async ({ params }: Props) => {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) notFound();

    // posts is newest first: "previous" is the older post, "next" the newer one
    const index = posts.indexOf(post);
    const older = posts[index + 1];
    const newer = posts[index - 1];
    const { Content } = post;

    return (
        <div id="blog-post-page" className="blog-pages">
            <article className="post-section section mx-auto rounded-2">
                <Link href='/blog' className="back-link d-inline-flex align-items-center">
                    <i className="bi bi-arrow-left-short" aria-hidden="true" /> Back To Blogs
                </Link>
                <header className="post-header">
                    <h1 className="post-heading">{post.title}</h1>
                    <ul className="post-meta list-inline mb-0">
                        <li className="list-inline-item">
                            <Image className="author-img rounded-circle" src="/assets/images/profile.jpg" alt="" width={28} height={28} />
                            By <Link href='/about'>Antonio Olvera</Link>
                        </li>
                        <li className="list-inline-item"><i className="bi bi-calendar3" aria-hidden="true" /> <time dateTime={post.date}>{formatPostDate(post.date)}</time></li>
                        <li className="list-inline-item"><i className="bi bi-clock" aria-hidden="true" /> {post.readTime} min read</li>
                    </ul>
                </header>
                <Image
                    className="post-cover rounded-2"
                    src={post.coverUrl}
                    alt=""
                    width={800} height={400}
                    priority
                />
                <div className="post-body">
                    <Content />
                </div>
                <footer className="post-footer">
                    <ul className="post-tags list-inline mb-0" aria-label="Tags">
                        {post.tags.map(t => <li key={t} className="list-inline-item">{t}</li>)}
                    </ul>
                    {(older || newer) &&
                        <nav className="post-nav" aria-label="More posts">
                            {older
                                ? <Link href={`/blog/${older.slug}`}><i className="bi bi-arrow-left-short" aria-hidden="true" /> {older.title}</Link>
                                : <span />}
                            {newer && <Link href={`/blog/${newer.slug}`}>{newer.title} <i className="bi bi-arrow-right-short" aria-hidden="true" /></Link>}
                        </nav>
                    }
                </footer>
            </article>

            <section className="blog-section cta-section section mx-auto">
                <h3 className="cta-heading text-center">Want to Build Something with AI?</h3>
                <p className="cta-intro text-center limit-max-width mx-auto mb-0">
                    I help teams bring AI agents and AI-assisted features into real products. Let&apos;s talk about your idea.
                </p>
                <div className="blog-actions">
                    <Link href='/blog' className="btn btn-outline-custom rounded-pill d-inline-flex align-items-center">
                        <i className='bi bi-arrow-left-short' /> All Posts
                    </Link>
                    <Link href='/contact' className="btn-two btn btn-secondary d-inline-flex align-items-center">
                        Get In Touch <i className='bi bi-chat-dots' />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default BlogPostPage;
