import React from 'react';
import Image from 'next/image';
import { clients } from '@/data/projects';
import './_clients.style.scss';

interface Props {
    title?: string;
    children?: React.ReactNode; // intro paragraph content
};

const DEFAULT_INTRO = <>
    Over the years I&apos;ve had the privilege of building software for <strong>global enterprises</strong>, <strong>consultancies</strong> and <strong>world-class brands</strong>: from IBM&apos;s internal platforms to restaurant operations for Tim Hortons and Burger King, and football data for the World Cup in Qatar. Their trust is the best proof of my commitment to <strong>quality</strong>, <strong>reliability</strong> and <strong>real impact</strong>.
</>;

// "Trusted by" logo wall, shared by /projects and /about
const Clients: React.FC<Props> = ({ title = 'Trusted by Global Brands', children = DEFAULT_INTRO }: Props) => {
    return (
        <section className="clients-section section mx-auto" aria-labelledby="clients-heading">
            <h3 id="clients-heading" className="clients-heading text-center">{title}</h3>
            <p className="clients-intro text-center mx-auto">{children}</p>
            <ul className="clients-grid list-unstyled">
                {clients.map(c => (
                    <li key={c.name} className="client-tile" title={c.name}>
                        <Image src={c.logo} alt={`${c.name} logo`} width={c.width} height={c.height} className="client-logo" />
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Clients;
