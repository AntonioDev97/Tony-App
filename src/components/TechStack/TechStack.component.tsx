import React from 'react';
import Image from 'next/image';
import './_TechStack.style.scss';

interface Props {
    items: string[];
    size?: 'sm'|'md'|'lg'
}

const SIZES_PX = { sm: 25, md: 50, lg: 60 };

// Display names for logo files whose name differs from the product name
const LABELS: Record<string, string> = {
    NextJs: 'Next.js',
    Node: 'Node.js',
    watsonx: 'watsonx.ai',
    IBMCloud: 'IBM Cloud',
    IBMCloudDatabases: 'IBM Cloud Databases',
    Spring: 'Spring Boot',
    Cirrus: 'Cirrus CI/CD',
    AWS: 'AWS Cloud',
    Vue: 'Vue.js',
    IBMEventNotifications: 'IBM Event Notifications',
    watsonxAgent: 'watsonx Agent',
    Azure: 'Microsoft Azure',
};

const TechStack: React.FC<Props> = ({ items, size='sm' }: Props) => {
    const sizePx: number = SIZES_PX[size];

    return (
    <ul className="tech-stack" aria-label="Tech stack">
        {items.map(t =>
            <li key={t} className="tech-item">
                <Image
                    className='rounded'
                    src={`/assets/images/logos/tech/${t}.svg`}
                    alt={`${LABELS[t] || t} logo`}
                    width={sizePx} height={sizePx}
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title={LABELS[t] || t}
                />
            </li>
        )}
    </ul>
    );
};

export default TechStack;