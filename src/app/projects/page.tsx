import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ProjectItem from '@/components/Projects/ProjecItem';
import Clients from '@/components/Clients';
import { projects } from '@/data/projects';
import './_projects.style.scss';

export const metadata: Metadata = {
    title: "Tony's Projects",
    description: 'Projects and innovative solutions that Tony has worked on'
};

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
                    {projects.map(p => (
                        <div key={p.title} className='col-12 col-md-6 col-lg-12'>
                            <ProjectItem {...p} />
                        </div>
                    ))}
                </div>
            </section>
            <Clients />
        </div>
    );
};

export default ProjectsPage;