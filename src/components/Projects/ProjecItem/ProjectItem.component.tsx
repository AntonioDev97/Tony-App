import React from 'react';
import { IProjectItem } from '@/interfaces/project.interface';
import Image from 'next/image';
import TechStack from '@/components/TechStack';
import Link from 'next/link';
import './ProjectItem.style.scss';

interface Props extends IProjectItem {
    className?: string;
};

const ProjectItem: React.FC<Props> = ({ className, title, description, imgUrl, stack, link, highlights }: Props) => {
    return (
        <article className={`project-element ${link ? 'is-clickable' : ''} ${className||''}`}>
            <div className="row">
            <div className='col-12 col-lg-5 col-xl-4 text-center project-thumb-container'>
                <Image
                    className='project-thumb rounded-2 my-3 my-lg-0 rounded mx-auto'
                    src={imgUrl}
                    alt={`${title} preview`}
                    width={265} height={177}
                />
            </div>
            <div className='col-12 col-lg-7 col-xl-8'>
                <h3 className="project-title mt-3 mt-lg-0">
                    {/* stretched-link makes the whole card clickable with a single link */}
                    {link
                        ? <Link className='stretched-link' href={link}>
                            {title}
                            <i className='bi bi-arrow-right-short project-arrow' aria-hidden="true" />
                        </Link>
                        : title}
                </h3>
                <p>{description}</p>
                {highlights && highlights.length > 0 &&
                    <ul className="project-highlights list-unstyled">
                        {highlights.map(h =>
                            <li key={h}><i className="bi bi-check2-circle" aria-hidden="true" /> {h}</li>
                        )}
                    </ul>
                }
                <div className='project-details'>
                    <TechStack items={stack} />
                </div>
            </div>
            </div>
        </article>
    );
};

export default ProjectItem;
