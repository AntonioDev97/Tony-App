import React from 'react';
import { IProjectItem } from '@/interfaces/project.interface';
import Image from 'next/image';
import TechStack from '@/components/TechStack';
import Link from 'next/link';
import './ProjectItem.style.scss';

interface Props extends IProjectItem {
    className?: string;    
};

const ProjectItem: React.FC<Props> = ({ className, title, description, imgUrl, stack, link }: Props) => {
    return (
        <div className={`project-element ${className||''}`}>
            <div className="row">
            <div className='col-12 col-lg-5 col-xl-4 text-center project-thumb-container'>
                <Image
                    className='project-thumb rounded-2 my-3 my-lg-0 rounded mx-auto'
                    src={imgUrl}
                    alt='Project thumb image'
                    width={265} height={177}
                />
            </div>
            <div className='col-12 col-lg-7 col-xl-8'>
                <h3 className="project-title mt-3 mt-lg-0">{title}</h3>
                <p>{description}</p>
                <h4 className="project-subtitle mb-1">Tech Stack:</h4>
                <div className='project-details'>
                    <TechStack items={stack} />
                    <Link className='btn btn-outline-custom view-btn' href={link}>
                        View &nbsp;&nbsp;
                        <i className='bi bi-file-earmark-code' />
                    </Link>
                </div>
            </div>
            </div>
        </div>
    );
};

export default ProjectItem;