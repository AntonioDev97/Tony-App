import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import TopSection from '@/components/TopSection';
import Carousel from '@/components/Carousel';
import {
    WatsonxFieldIllustration,
    SkillsIllustration,
    AgentIllustration,
    PromptIllustration,
} from '@/components/AIIllustrations/AIIllustrations.component';
import '../_projects.style.scss';

export const metadata: Metadata = {
    title: "Tony's Projects - OIC",
    description: "IBM's Open Innovation Community platform: a full-stack app that consolidated 5 legacy applications into one modular platform."
};

const IMG = '/assets/images/projects/oic';

const keyResults = [
    { icon: 'bi-layers', value: '5 → 1', label: 'legacy apps consolidated' },
    { icon: 'bi-person-up', value: '50K+', label: 'weekly users' },
    { icon: 'bi-speedometer2', value: '6.5x', label: 'faster load times' },
    { icon: 'bi-graph-up-arrow', value: '40%', label: 'more user retention' },
];

const objectives = [
    'Bring five separate legacy applications into a single platform.',
    'Give employees one place to create, discover, join and deliver initiatives.',
    'Secure every module with single sign-on and role-based access.',
    'Make the platform faster and easier to maintain and extend.',
];

const challenges = [
    'Five applications, each with its own UI, data model and login flow.',
    'Users had to jump between tools to create an initiative, find volunteers, publish results or manage their chapter.',
    'Duplicated data and manual processes made reporting slow and error-prone.',
    'Aging code bases with slow load times that were hard to maintain.',
    'The migration had to happen without interrupting an active community.',
];

const features = [
    { title: 'Initiative lifecycle', text: 'a guided workflow from Draft → Submitted → Open → Publication → Report → Showcase, with leaders, executive champions and sprints.' },
    { title: 'Volunteer calls', text: 'initiatives post open roles with a weekly commitment and employees request to join in one click.' },
    { title: 'Published assets', text: 'a searchable catalog of the reports, playbooks and other deliverables produced by initiatives.' },
    { title: 'Chapters & SIGs', text: 'a worldwide directory with a points-based standing system and a potential-standing calculator.' },
    { title: 'Roles, SSO & admin tools', text: 'single sign-on, session control and role-based access, with dedicated admin views per module.' },
    { title: 'Integrations & reporting', text: 'Slack, GitHub and Box integrations, participation summaries, key reports and data export.' },
];

// logo: file name in /assets/images/logos/tech, or a Bootstrap icon when there is no logo
const techStack: { name: string; logo?: string; icon?: string; variant?: 'cloud' }[] = [
    { name: 'JavaScript', logo: 'JavaScript' },
    { name: 'TypeScript', logo: 'TypeScript' },
    { name: 'React', logo: 'React' },
    { name: 'Next.js', logo: 'NextJs' },
    { name: 'Node.js', logo: 'Node' },
    { name: 'GraphQL', logo: 'GraphQL' },
    { name: 'MongoDB', logo: 'MongoDB' },
    { name: 'Jest', logo: 'Jest' },
    { name: 'watsonx.ai', icon: 'bi-stars' },
    { name: 'IBM Cloud', icon: 'bi-cloud-check', variant: 'cloud' },
    { name: 'Cirrus CI/CD', icon: 'bi-arrow-repeat', variant: 'cloud' },
    { name: 'Kubernetes', icon: 'bi-gear-wide-connected', variant: 'cloud' },
];

const cloud = [
    { icon: 'bi-arrow-repeat', title: 'CI/CD with Cirrus', text: 'Automated build, test and deployment pipelines, so every change ships the same way, safely and quickly.' },
    { icon: 'bi-gear-wide-connected', title: 'Kubernetes', text: 'The front end and API run as containers in Kubernetes pods, which makes the platform easy to scale and keeps environments consistent.' },
    { icon: 'bi-database-check', title: 'Managed database', text: 'Data lives in a managed database on IBM Cloud, with backups and high availability handled by the platform.' },
];

const aiFeatures = [
    {
        Art: WatsonxFieldIllustration,
        icon: 'bi-plug',
        title: 'watsonx.ai integration',
        text: 'Connected the platform to IBM watsonx.ai through a secure backend service, so users get AI help in the initiative fields without leaving the form.',
    },
    {
        Art: SkillsIllustration,
        icon: 'bi-puzzle',
        title: 'AI skills',
        text: 'Built reusable skills for focused tasks such as drafting, improving and summarizing initiative content, which any part of the platform can call.',
    },
    {
        Art: AgentIllustration,
        icon: 'bi-robot',
        title: 'AI agent',
        text: 'Created an agent that understands the user’s request, picks the right skill and uses platform context to give relevant, actionable answers.',
    },
    {
        Art: PromptIllustration,
        icon: 'bi-terminal',
        title: 'Prompt engineering',
        text: 'Designed and tuned prompt templates with context, rules and tone, to keep responses accurate, consistent and aligned with OIC guidelines.',
    },
];

const results = [
    { value: '5 → 1', title: 'Five legacy apps consolidated into one platform', text: 'Initiatives, volunteer calls, published assets and chapters now live in a single modular code base with one login and a consistent experience.' },
    { value: '50K+', title: 'Weekly users across the organization', text: 'Employees around the world use the platform every week to find, join and lead innovation initiatives.' },
    { value: '6.5x', title: '6.5x faster load times', text: 'Pages load significantly faster than in the legacy applications, thanks to a modern Next.js front end and an optimized GraphQL API.' },
    { value: '40%', title: '40% more user retention', text: 'A single, consistent place to collaborate keeps employees engaged and coming back to the community.' },
];

const CaseStudySection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <section className="case-study-section section mx-auto">
        <div className="row gx-5">
            <div className="col-12 col-lg-3">
                <h3 className="case-study-heading mb-4">{title}</h3>
            </div>
            <div className="col-12 col-lg-9 case-study-section-content">
                {children}
            </div>
        </div>
    </section>
);

const OICProjectPage: React.FC = () => {
    return (
        <div id="oic-project" className='project-details-page'>
            <TopSection title='IBM OIC Platform' imgURL={`${IMG}/thumb.gif`} imgAlt='OIC platform preview'>
                <Carousel
                    className='mt-4 mb-5'
                    autoplay
                    items={[
                        { imgURL: `${IMG}/thumb.png`, imgAlt: 'OIC home page' },
                        { imgURL: `${IMG}/oic-16.png`, imgAlt: 'OIC opportunities section' },
                        { imgURL: `${IMG}/oic-1.png`, imgAlt: 'OIC initiatives list' },
                        { imgURL: `${IMG}/oic-5.png`, imgAlt: 'OIC initiative details form' },
                        { imgURL: `${IMG}/oic-14.png`, imgAlt: 'OIC home page in dark theme' },
                        { imgURL: `${IMG}/oic-17.png`, imgAlt: 'OIC chapters and SIGs overview' },
                        { imgURL: `${IMG}/oic-11.png`, imgAlt: 'OIC chapters directory' },
                        { imgURL: `${IMG}/oic-13.png`, imgAlt: 'OIC chapter standing page' },
                    ]}
                />
                <div className="case-study-intro mb-5">
                    <p className="mb-0">
                        IBM’s <strong>Open Innovation Community (OIC)</strong> connects employees around the world with innovation initiatives, chapters and special interest groups. I designed and built the <strong>full-stack platform</strong> that replaced <strong>5 legacy applications</strong> with one <strong>modular, scalable</strong> app, giving the community a single place to create, discover, join and deliver initiatives.
                    </p>
                </div>
                <div className="key-results">
                    <div className="row align-content-end gy-4">
                        {keyResults.map(r => (
                            <div key={r.label} className="item col-6 col-md-3 text-center">
                                <i className={`item-icon bi ${r.icon}`} />
                                <div className="key-data">{r.value}</div>
                                <div className="data-desc">{r.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <p className="case-note text-center mt-5 mb-0">
                    <em><strong>Note</strong>: Project details and visuals have been generalized to protect confidential information.</em>
                </p>
            </TopSection>

            <CaseStudySection title="Background">
                <p>
                    Over the years, the OIC’s tooling had grown into separate applications for initiatives, volunteering, published content and chapter management. Each one solved part of the problem, but together they made it hard for employees to take part and hard for the team to keep everything running.
                </p>
                <h4 className="pt-4 pb-2">Project Objectives</h4>
                <ul className="py-2">
                    {objectives.map(o => <li key={o} className="mb-3">{o}</li>)}
                </ul>
                <h4 className="pt-2 pb-2">Project Challenge</h4>
                <p>Replacing five working applications at once, for an active community, came with real constraints:</p>
                <ul className="py-2 mb-0">
                    {challenges.map(c => <li key={c} className="mb-3">{c}</li>)}
                </ul>
            </CaseStudySection>

            <CaseStudySection title="Solutions">
                <p>
                    A single, modular application organized around the way the community works. A <strong>Next.js / React</strong> front end talks to a <strong>Node.js GraphQL API</strong> backed by <strong>MongoDB</strong>, with SSO and role-based access applied across every module, all running on <strong>IBM Cloud</strong>.
                </p>
                <ul className="py-2 mb-4">
                    {features.map(f => <li key={f.title} className="mb-3"><strong>{f.title}:</strong> {f.text}</li>)}
                </ul>
                <h4 className="pt-2 pb-2">Cloud &amp; DevOps</h4>
                <p>The platform is deployed and operated on <strong>IBM Cloud</strong> services:</p>
                <div className="d-flex flex-column gap-3 mb-5">
                    {cloud.map(c => (
                        <div key={c.title} className="cloud-card d-flex align-items-start gap-3">
                            <i className={`bi ${c.icon}`} aria-hidden="true" />
                            <div>
                                <h5 className="cloud-card-title">{c.title}</h5>
                                <p className="mb-0">{c.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <h4 className="mb-4">Tech Stack</h4>
                <ul className="tech-grid list-unstyled mb-0">
                    {techStack.map(t => (
                        <li key={t.name} className="tech-tile">
                            {t.logo
                                ? <Image src={`/assets/images/logos/tech/${t.logo}.svg`} alt={`${t.name} logo`} width={40} height={40} className="rounded" />
                                : <i className={`bi ${t.icon} tech-tile-icon ${t.variant || ''}`} aria-hidden="true" />}
                            <span>{t.name}</span>
                        </li>
                    ))}
                </ul>
            </CaseStudySection>

            <CaseStudySection title="AI Integrations">
                <p>
                    Writing a strong initiative takes time, so I brought <strong>generative AI</strong> straight into the platform. Built on <strong>IBM watsonx.ai</strong>, the AI layer helps employees turn a rough idea into a clear, complete initiative, right inside the fields they are already filling in.
                </p>
                <div className="row g-4 mt-1 mb-4">
                    {aiFeatures.map(f => (
                        <div key={f.title} className="col-12 col-md-6">
                            <div className="ai-card h-100">
                                <div className="ai-card-art">
                                    <f.Art />
                                </div>
                                <div className="ai-card-body">
                                    <h4 className="ai-card-title">
                                        <i className={`bi ${f.icon}`} aria-hidden="true" /> {f.title}
                                    </h4>
                                    <p className="mb-0">{f.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="ai-highlight d-flex align-items-center gap-3 mb-0">
                    <i className="bi bi-stars" aria-hidden="true" />
                    <span>From integration to agent: I designed, built and tuned the <strong>end-to-end AI experience</strong>, ready to scale to new use cases across the platform.</span>
                </div>
            </CaseStudySection>

            <CaseStudySection title="Results">
                <p className="mb-5">
                    The new platform became the single home of the community, with faster pages, one login and a codebase the team can keep growing.
                </p>
                {results.map((r, i) => (
                    <div key={r.title} className={`result-item ${i < results.length - 1 ? 'mb-5' : ''}`}>
                        <div className="row align-items-center">
                            <div className="col-auto">
                                <div className="result-data">{r.value}</div>
                            </div>
                            <div className="col">
                                <div className="result-data-desc">
                                    <h4 className="mb-2">{r.title}</h4>
                                    <p className="mb-0">{r.text}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </CaseStudySection>

            <section className="leadgen-section section mx-auto">
                <h3 className="section-heading text-center text-highlight">Need Help With Your Project?</h3>
                <p className="intro text-center limit-max-width mx-auto mb-0">
                    I build scalable full-stack platforms, from legacy migrations to new products. If you have a project in mind, I’d love to hear about it.
                </p>
                <div className="leadgen-actions">
                    <Link href='/projects' className="btn btn-outline-custom rounded-pill d-inline-flex align-items-center">
                        <i className='bi bi-arrow-left-short' /> All Projects
                    </Link>
                    <Link href='/contact' className="btn-two btn btn-secondary d-inline-flex align-items-center">
                        Get In Touch <i className='bi bi-arrow-right-short' />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default OICProjectPage;
