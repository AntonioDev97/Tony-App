import React from 'react';
import Image from 'next/image';
import './_TechStack.style.scss';

interface Props {
    items: string[];
    size?: 'sm'|'md'
}

const TechStack: React.FC<Props> = ({ items, size='sm' }: Props) => {
    const sizePx: number = size == 'md' ? 50 : 25;

    return (
    <ul className="tech-stack">
        {items.map(t =>
            <li key={t} className="tech-item">
                <Image
                    className='rounded'
                    src={`/assets/images/logos/tech/${t}.svg`}
                    alt={t + ' logo tech image'}
                    width={sizePx} height={sizePx}
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title={t}
                />
            </li>
        )}
    </ul>
    );
};

export default TechStack;