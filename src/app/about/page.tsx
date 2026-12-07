import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ProjectItem from '@/components/Projects/ProjecItem';
import TechStack from '@/components/TechStack';
import Clients from '@/components/Clients';
import { projects } from '@/data/projects';
import './_about.style.scss';

export const metadata: Metadata = {
    title: "Tony's About",
    description: "Tony's about page - discover more about Tony"
};

// Headline numbers, all taken from the projects and resume
const stats: { value: string; label: string }[] = [
    { value: '10+', label: 'Years building software' },
    { value: '50K+', label: 'Weekly users on apps' },
    { value: '500K+', label: 'Emails sent per month' },
    { value: '6.5x', label: 'Faster load times' },
];

const services: { icon: string; title: string; description: React.ReactNode }[] = [
    {
        icon: 'bi-window-stack',
        title: 'Full-Stack Web Development',
        description: <>Scalable web platforms, from new products to legacy migrations, built with <strong>React</strong>, <strong>Next.js</strong>, <strong>Node.js</strong>, <strong>TypeScript</strong>, etc.</>,
    },
    {
        icon: 'bi-stars',
        title: 'AI Engineering',
        description: <>AI agents, multi-agent orchestrations and AI-assisted features built on <strong>watsonx.ai</strong> and modern LLMs.</>,
    },
    {
        icon: 'bi-cloud-check',
        title: 'Cloud & DevOps',
        description: <>Deployments on <strong>IBM Cloud</strong>, <strong>AWS</strong> and <strong>Azure</strong> with <strong>Kubernetes</strong>, serverless and automated <strong>CI/CD</strong> pipelines.</>,
    },
    {
        icon: 'bi-diagram-3',
        title: 'Software Architecture',
        description: <>Microservices, queue-based processing, <strong>SSO</strong> and hierarchical <strong>RBAC</strong> designed for reliability and growth.</>,
    },
    {
        icon: 'bi-database',
        title: 'APIs & Databases',
        description: <><strong>REST</strong> and <strong>GraphQL</strong> APIs backed by <strong>relational</strong> and <strong>non-relational</strong> databases such as <strong>SQL</strong>, <strong>MongoDB</strong> and <strong>Redis</strong>, tested with <strong>Jest</strong>.</>,
    },
    {
        icon: 'bi-people',
        title: 'Tech Leadership',
        description: <>Leading and mentoring developers, technical interviews and agile delivery with cross-team collaboration.</>,
    },
];

const techStack: string[] = [
    'JavaScript', 'TypeScript', 'React', 'NextJs', 'Vue', 'Node', 'Express', 'Java', 'Spring', 'GraphQL',
    'MongoDB', 'PostgreSQL', 'IBMCloudDatabases', 'Redis', 'Jest', 'watsonx', 'watsonxAgent', 'IBMCloud', 'IBMEventNotifications',
    'AWS', 'Azure', 'Kubernetes', 'Serverless', 'Cirrus', 'GitHub', 'SendGrid', 'Jira', 'Scrum', 'Figma',
];

const CREDLY_URL = 'https://www.credly.com/users/antonio-olvera-cruz';

const certifications: { name: string; issuer: string; date: string; topics: string }[] = [
    {
        name: 'Certified Professional Developer',
        issuer: 'IBM',
        date: 'August 2025',
        topics: 'Cloud & Serverless, Kubernetes, Clusters, CI/CD, IBM Cloud Services',
    },
    {
        name: 'IBM Certified Advocate - Cloud v2',
        issuer: 'IBM',
        date: 'March 2023',
        topics: 'Cloud Introduction, Cloud Architecture, Node.js, IBM Cloud Services',
    },
];

const collaboration: { icon: string; text: string }[] = [
    { icon: 'bi-arrow-repeat', text: 'Scrum delivery: sprint planning, daily stand-ups, reviews and retrospectives' },
    { icon: 'bi-translate', text: 'Global, distributed teams across time zones, communicating in English and Spanish' },
    { icon: 'bi-diagram-2', text: 'Cross-team collaboration and InnerSource contributions at IBM' },
    { icon: 'bi-person-workspace', text: 'Mentoring developers, technical interviews and team leadership' },
];

// Projects that have a case study come first
const featuredProjects = [...projects].sort((a, b) => Number(!!b.link) - Number(!!a.link)).slice(0, 2);

const AboutPage: React.FC = () => {
    return (
        <div id="about-page">
            <section className='top-section mx-auto rounded-2'>
                <div className="top-section-header px-4 px-lg-5">
                    <div className="profile-holder text-center">
                        <Image
                            className="profile-img rounded-circle"
                            src="/assets/images/profile.jpg"
                            alt="Antonio Olvera profile"
                            width={200} height={200}
                        />
                    </div>
                    <div className="intro-holder">
                        <h2 className="intro-name text-center mb-1">ANTONIO OLVERA</h2>
                        <div className="intro-role text-center text-uppercase mb-3">Senior Full-Stack Engineer | AI</div>
                        <div className="profile-intro text-center limit-max-width mx-auto">
                            <p>Hi, I’m a Senior <strong>Software Engineer</strong> with over <strong>10</strong> years of experience building scalable web applications and <strong>cloud-based</strong> systems. I specialize in <strong>full-stack</strong> development, modern software <strong>architectures</strong>, and integrating <strong>AI-driven</strong> solutions to build efficient and reliable systems.</p>
                        </div>
                    </div>
                    <div className="hero-actions">
                        <Link href='/projects' className="btn-two btn btn-secondary d-inline-flex align-items-center">
                            View Projects <i className='bi bi-arrow-right-short' />
                        </Link>
                        <Link href='/resume' className="btn btn-outline-custom rounded-pill d-inline-flex align-items-center">
                            View Resume <i className='bi bi-file-earmark-person' />
                        </Link>
                    </div>
                    <ul className="stats-grid list-unstyled">
                        {stats.map(s => (
                            <li key={s.label} className="stat-item text-center">
                                <div className="stat-value">{s.value}</div>
                                <div className="stat-label">{s.label}</div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="about-section section mx-auto" aria-labelledby="services-heading">
                <h3 id="services-heading" className="about-heading text-center">What I Do</h3>
                <p className="about-intro text-center mx-auto">
                    I turn complex business needs into <strong>reliable</strong>, <strong>maintainable</strong> software, owning the full lifecycle from architecture to production.
                </p>
                <div className="row g-3">
                    {services.map(s => (
                        <div key={s.title} className="col-12 col-md-6 col-xl-4">
                            <article className="service-card h-100">
                                <i className={`service-icon bi ${s.icon}`} aria-hidden="true" />
                                <h4 className="service-title">{s.title}</h4>
                                <p className="mb-0">{s.description}</p>
                            </article>
                        </div>
                    ))}
                </div>
            </section>

            <section className="about-section section mx-auto" aria-labelledby="featured-heading">
                <h3 id="featured-heading" className="about-heading text-center">Featured Projects</h3>
                <p className="about-intro text-center mx-auto">
                    A selection of the platforms I&apos;ve built, serving <strong>thousands of users</strong> at enterprise scale.
                </p>
                <div className="row g-4">
                    {featuredProjects.map(p => (
                        <div key={p.title} className="col-12">
                            <ProjectItem {...p} />
                        </div>
                    ))}
                </div>
                <div className="text-center mt-5">
                    <Link href='/projects' className="btn btn-outline-custom rounded-pill d-inline-flex align-items-center">
                        More Projects <i className='bi bi-arrow-right-short' />
                    </Link>
                </div>
            </section>

            <section className="about-section section mx-auto" aria-labelledby="skills-heading">
                <h3 id="skills-heading" className="about-heading text-center">Skills & Experience</h3>
                <p className="about-intro text-center mx-auto">
                    The technologies I use every day to design, build and ship production software.
                </p>
                <div className="about-stack">
                    <TechStack items={techStack} size='md' />
                </div>
                <div className="row g-4 mt-5">
                    <div className="col-12 col-lg-6">
                        <article className="experience-card h-100">
                            <h4 className="experience-title">
                                <i className="bi bi-patch-check" aria-hidden="true" /> Certifications
                            </h4>
                            <ul className="list-unstyled cert-list mb-0">
                                {certifications.map(c => (
                                    <li key={c.name}>
                                        <div className="cert-name">{c.name}</div>
                                        <div className="cert-meta">{c.issuer} · {c.date}</div>
                                        <div className="cert-topics">{c.topics}</div>
                                    </li>
                                ))}
                            </ul>
                            <a href={CREDLY_URL} target="_blank" rel="noopener noreferrer" className="cert-link d-inline-flex align-items-center">
                                Verify on Credly <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                            </a>
                        </article>
                    </div>
                    <div className="col-12 col-lg-6">
                        <article className="experience-card h-100">
                            <h4 className="experience-title">
                                <i className="bi bi-globe-americas" aria-hidden="true" /> How I Collaborate
                            </h4>
                            <p>
                                I&apos;ve spent my career in <strong>agile</strong> teams, working side by side with engineers, designers and stakeholders <strong>around the world</strong>.
                            </p>
                            <ul className="list-unstyled collab-list mb-0">
                                {collaboration.map(c => (
                                    <li key={c.text}>
                                        <i className={`bi ${c.icon}`} aria-hidden="true" />
                                        <span>{c.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    </div>
                </div>
                <div className="text-center mt-5">
                    <Link href='/resume' className="btn btn-outline-custom rounded-pill d-inline-flex align-items-center">
                        View Full Resume <i className='bi bi-arrow-right-short' />
                    </Link>
                </div>
            </section>

            <Clients />

            <section className="about-section cta-section section mx-auto">
                <h3 className="about-heading text-center">Let&apos;s Work Together</h3>
                <p className="about-intro text-center mx-auto mb-0">
                    I&apos;m open to new opportunities and collaborations. If you have a project in mind, I&apos;d love to hear about it.
                </p>
                <div className="hero-actions">
                    <Link href='/contact' className="btn-two btn btn-secondary d-inline-flex align-items-center">
                        Get In Touch <i className='bi bi-chat-dots' />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
