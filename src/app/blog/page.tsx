import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { posts, formatPostDate } from '@/data/blog';
import './_blog.style.scss';

export const metadata: Metadata = {
    title: "Tony's Blog",
    description: 'Articles by Antonio Olvera about AI, software engineering, cloud architecture and real-world lessons from building products.'
};

const BlogPage: React.FC = () => {
    return (
        <div id="blog-page" className="blog-pages">
            <section className='top-section mx-auto rounded-2'>
                <div className="top-section-header px-4 px-lg-5">
                    <div className="profile-holder text-center">
                        <Image
                            className="profile-img rounded-circle"
                            src="/assets/images/profile-blog-v2.jpg"
                            alt="Antonio Olvera profile"
                            width={200} height={200}
                        />
                    </div>
                    <div className="intro-holder">
                        <h2 className="intro-name text-center mb-3">MY BLOG</h2>
                        <div className="profile-intro text-center limit-max-width mx-auto">
                            <p>Thoughts and lessons from building software: <strong>AI</strong> and <strong>agents</strong>, <strong>cloud architecture</strong>, <strong>full-stack</strong> development and the <strong>people</strong> side of engineering.</p>
                        </div>
                    </div>
                    <div className="blog-actions">
                        <Link href='/projects' className="btn-two btn btn-secondary d-inline-flex align-items-center">
                            View My Projects <i className='bi bi-arrow-right-short' />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="blog-section section mx-auto" aria-label="Blog posts">
                <ul className="list-unstyled mb-0 post-list">
                    {posts.map(p => (
                        <li key={p.slug}>
                            <article className="post-item">
                                <div className="row g-4">
                                    <div className="col-12 col-md-5 post-thumb-container">
                                        <Image
                                            className="post-thumb rounded-2"
                                            src={p.coverUrl}
                                            alt=""
                                            width={800} height={400}
                                        />
                                    </div>
                                    <div className="col-12 col-md-7 align-self-center">
                                        <h3 className="post-title">
                                            <Link className="stretched-link" href={`/blog/${p.slug}`}>{p.title}</Link>
                                        </h3>
                                        <ul className="post-meta list-inline">
                                            <li className="list-inline-item"><i className="bi bi-calendar3" aria-hidden="true" /> <time dateTime={p.date}>{formatPostDate(p.date)}</time></li>
                                            <li className="list-inline-item"><i className="bi bi-clock" aria-hidden="true" /> {p.readTime} min read</li>
                                        </ul>
                                        <p className="post-excerpt">{p.excerpt}</p>
                                        <ul className="post-tags list-inline mb-0">
                                            {p.tags.map(t => <li key={t} className="list-inline-item">{t}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            </article>
                        </li>
                    ))}
                </ul>
                <p className="more-posts text-center mb-0">
                    <i className="bi bi-vector-pen" aria-hidden="true" /> More articles are on the way.
                </p>
            </section>

            <section className="blog-section cta-section section mx-auto">
                <h3 className="cta-heading text-center">Need Help With Your Project?</h3>
                <p className="cta-intro text-center limit-max-width mx-auto mb-0">
                    I build scalable full-stack platforms and AI-powered features. If you have a project in mind, I&apos;d love to hear about it.
                </p>
                <div className="blog-actions">
                    <Link href='/contact' className="btn-two btn btn-secondary d-inline-flex align-items-center">
                        Get In Touch <i className='bi bi-chat-dots' />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default BlogPage;
