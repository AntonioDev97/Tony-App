import React from 'react';
import Image from 'next/image';
import './_topSection.style.scss';

interface Props {
    title: string;
    description?: string;
    imgURL: string;
    imgAlt?: string;
    children?: React.ReactNode;
};  

const TopSection: React.FC<Props> = ({ imgURL, imgAlt, title, description, children }: Props) => {
    return (
        <section className='top-section mx-auto rounded-2'>
            <div className="top-section-header px-4 px-lg-5">
                <div className="profile-holder text-center">
                    <Image
                        className="profile-img rounded-circle"
                        src={imgURL}
                        alt={imgAlt || "top section image"}
                        width={200} height={200}
                    />
                </div>
                <div className="intro-holder">
                    <h2 className="intro-name text-center mb-3">{title}</h2>
                    { description &&
                    <div className="profile-intro text-center limit-max-width mx-auto">
                        <p>{description}</p>
                    </div>
                    }
                </div>
                { children }
            </div>
        </section>
    );
};

export default TopSection;