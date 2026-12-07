import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ProjectItem from '@/components/Projects/ProjecItem';
import './_projects.style.scss';

export const metadata: Metadata = {
    title: "Tony's Projects",
    description: 'Projects and innovative solutions that Tony has worked on'
};

// Companies and brands I have built software for (logos in /public/assets/images/logos)
const clients: { name: string; logo: string; width: number; height: number }[] = [
    { name: 'IBM', logo: '/assets/images/logos/ibm.png', width: 4464, height: 1944 },
    { name: 'Softtek', logo: '/assets/images/logos/softtek.png', width: 4167, height: 2250 },
    { name: 'Burger King', logo: '/assets/images/logos/clients/burgerking.svg', width: 64, height: 64 },
    { name: 'Tim Hortons', logo: '/assets/images/logos/clients/timhortons.svg', width: 300, height: 65 },
    { name: 'Golstats', logo: '/assets/images/logos/clients/golstats.png', width: 700, height: 190 },
    { name: 'World Cup Qatar 2022', logo: '/assets/images/logos/clients/qatar2022.svg', width: 240, height: 80 },
    { name: 'Farmacias Guadalajara', logo: '/assets/images/logos/fg.png', width: 600, height: 162 },
];

const ProjectsPage: React.FC = () => {
    return (
        <div id="projects-page">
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
                        <h2 className="intro-name text-center mb-3">PROJECTS</h2>
                        <div className="profile-intro text-center limit-max-width mx-auto">
                            <p>These <strong>projects</strong> showcase how I approach <strong>real-world</strong> problem solving—combining <strong>software engineering</strong>, <strong>cloud architecture</strong>, <strong>AI</strong> and modern technologies to build scalable and <strong>practical</strong> solutions, with a focus on <strong>efficiency</strong>, <strong>reliability</strong>, and <strong>maintainability</strong>.</p>
                        </div>
                    </div>
                    <div className="text-center" style={{ marginTop: '2rem' }}>
                        <Link href={'/contact'} className="btn-two btn btn-secondary py-2 d-inline-flex align-items-center">
                            Start A Conversation &nbsp;&nbsp;<i className='bi bi-chat-dots' style={{ fontSize: "1.2rem" }} />
                        </Link>
                    </div>
                </div>
            </section>
            <section className="projects-list section mx-auto">
                <div className="row justify-content-center g-4">
                    <div className='col-12 col-md-6 col-lg-12'>
                        <ProjectItem
                            title='OIC Platform'
                            description="Web Application for IBM’s Open Innovation Community that connects multidisciplinary talent to drive high-impact initiatives and innovation projects at global scale efficiently."
                            highlights={['5 legacy apps → 1', '50K+ weekly users', '6.5x faster load times']}
                            stack={['JavaScript', 'React', 'NextJs', 'Node', 'TypeScript', 'GraphQL', 'MongoDB', 'Jest', 'watsonx', 'IBMCloud']}
                            link={'/projects/oic'}
                            imgUrl={'/assets/images/projects/oic/thumb.gif'}
                        />
                    </div>
                    <div className='col-12 col-md-6 col-lg-12'>
                        <ProjectItem
                            title='Emailer App'
                            description="IBM email platform that manages templates, audience segmentation and distribution logic, with interactive performance metrics for deliveries, opens and clicks."
                            highlights={['500K+ emails / month', 'Open & click metrics', 'Automated CI/CD']}
                            stack={['JavaScript', 'TypeScript', 'React', 'Node', 'MongoDB', 'Jest', 'SendGrid', 'IBMEventNotifications', 'watsonxAgent', 'IBMCloud', 'Cirrus']}
                            imgUrl={'/assets/images/projects/emailer/thumb.svg'}
                        />
                    </div>
                    <div className='col-12 col-md-6 col-lg-12'>
                        <ProjectItem
                            title='Restaurant Manager'
                            description="Large-scale platform built at Softtek for Tim Hortons and Burger King that manages operations, inventory, logistics, equipment, personnel and products on a cloud architecture with queue-based processing."
                            highlights={['Tim Hortons & Burger King', 'Hierarchical RBAC', 'AWS serverless']}
                            stack={['JavaScript', 'TypeScript', 'React', 'Node', 'MongoDB', 'Jest', 'AWS', 'Serverless', 'Redis']}
                            imgUrl={'/assets/images/projects/restaurant/thumb.svg'}
                        />
                    </div>
                    <div className='col-12 col-md-6 col-lg-12'>
                        <ProjectItem
                            title='Football Data Management System'
                            description="Platform built at Golstats for the FIFA World Cup Qatar 2022 that manages teams, players, scouting, coaches, evaluations and transfers, with complex role hierarchies on a microservices architecture."
                            highlights={['FIFA World Cup Qatar 2022', 'Microservices', 'Tech lead']}
                            stack={['JavaScript', 'TypeScript', 'Vue', 'Node', 'Express', 'MongoDB', 'Jest', 'Figma', 'Azure']}
                            imgUrl={'/assets/images/projects/fdms/thumb.svg'}
                        />
                    </div>
                </div>
            </section>
            <section className="clients-section section mx-auto" aria-labelledby="clients-heading">
                <h3 id="clients-heading" className="clients-heading text-center">Trusted by Global Brands</h3>
                <p className="clients-intro text-center mx-auto">
                    Over the years I&apos;ve had the privilege of building software for <strong>global enterprises</strong>, <strong>consultancies</strong> and <strong>world-class brands</strong>: from IBM&apos;s internal platforms to restaurant operations for Tim Hortons and Burger King, and football data for the World Cup in Qatar. Their trust is the best proof of my commitment to <strong>quality</strong>, <strong>reliability</strong> and <strong>real impact</strong>.
                </p>
                <ul className="clients-grid list-unstyled">
                    {clients.map(c => (
                        <li key={c.name} className="client-tile" title={c.name}>
                            <Image src={c.logo} alt={`${c.name} logo`} width={c.width} height={c.height} className="client-logo" />
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default ProjectsPage;