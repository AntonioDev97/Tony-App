import React from 'react';

export interface IBlogPost {
    slug: string;            // URL: /blog/<slug>
    title: string;
    excerpt: string;         // shown on /blog and used as the page description
    date: string;            // ISO date, e.g. '2026-12-07'
    readTime: number;        // minutes
    tags: string[];
    coverUrl: string;
    Content: React.FC;       // the article body
}
