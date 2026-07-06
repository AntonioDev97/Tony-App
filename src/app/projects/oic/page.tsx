import React from 'react';
import { Metadata } from 'next';
import TopSection from '@/components/TopSection';
import Carousel from '@/components/Carousel';
import '../_projects.style.scss';

export const metadata: Metadata = {
    title: "Tony's Projects - OIC",
    description: 'OIC web application project'
};

const OICProjectPage: React.FC = () => {
    return (
        <div id="oic-project" className='project-details-page'>
            <TopSection title='IBM - OIC PLATFORM' imgURL='/assets/images/projects/oic/thumb.gif'>
                <Carousel
                    className='mt-4'
                    autoplay
                    items={[
                        { imgURL: '/assets/images/projects/oic/thumb.png', imgAlt: 'OIC Slide 1' },
                        { imgURL: '/assets/images/projects/oic/oic-16.png', imgAlt: 'OIC Slide 2' },
                        { imgURL: '/assets/images/projects/oic/oic-1.png', imgAlt: 'OIC Slide 3' },
                        { imgURL: '/assets/images/projects/oic/oic-5.png', imgAlt: 'OIC Slide 4' },
                        { imgURL: '/assets/images/projects/oic/oic-14.png', imgAlt: 'OIC Slide 5' },
                        { imgURL: '/assets/images/projects/oic/oic-17.png', imgAlt: 'OIC Slide 6' },
                        { imgURL: '/assets/images/projects/oic/oic-11.png', imgAlt: 'OIC Slide 7' },
                        { imgURL: '/assets/images/projects/oic/oic-13.png', imgAlt: 'OIC Slide 8' },
                    ]}
                />
                <p style={{ padding: '2rem 0', textAlign: 'center' }}>
                    Designed and developed a <strong>full-stack application</strong> for IBM’s <strong>Open Innovation Community (OIC)</strong>, enabling employees to <strong>discover, join, and contribute</strong> to innovation initiatives across multiple focus areas. The platform improves <strong>visibility and engagement</strong> in projects, fostering <strong>collaboration</strong> among diverse teams and accelerating <strong>innovation</strong> within the organization through a <strong>scalable and user-focused solution</strong>.
                </p>
                <p style={{ textAlign: 'center', fontSize: '1rem' }}><em><strong>Note</strong>: Project details and visuals have been generalized to protect confidential information.</em></p>
            </TopSection>
            <section className='section mx-auto pt-5'>
                <div className="key-results">
                    <div className="row align-content-end py-2">
                        <div className="item col-4 text-center">
                            <i className="item-icon bi bi-file-bar-graph"></i>
                            <div className="key-data">6.5x</div>
                            <div className="data-desc">Better load times</div>
                        </div>
                        <div className="item col-4 text-center">
                            <i className="item-icon bi bi-person-up"></i>
                            <div className="key-data">120k</div>
                            <div className="data-desc">User monthly</div>
                        </div>
                        <div className="item col-4 text-center">
                            <i className="item-icon bi bi-graph-up-arrow"></i>
                            <div className="key-data">40%</div>
                            <div className="data-desc">More user retention</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OICProjectPage;