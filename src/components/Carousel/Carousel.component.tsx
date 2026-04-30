'use client';
import React, { useEffect, useRef } from 'react';
import './_carousel.style.scss';


interface Props {
    className?: string;
    autoplay?: boolean;
    interval?: number;
    items: {
        imgURL: string;
        imgAlt?: string;
    }[];
};

const Carousel: React.FC<Props> = ({ items, autoplay, interval, className }: Props) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!autoplay || !ref.current) return;
        import('bootstrap').then(({ Carousel }) => {
            new Carousel(ref.current!, {
                interval: interval ||3000,
                ride: 'carousel',
            });
        });
    }, [autoplay, interval]);

    return (
        <div ref={ref} id="carousel" className={`carousel carousel-dark slide ${className || ''}`} >
            <div className="carousel-indicators" >
                {items.map((item, index) => (
                    <button key={index} type="button" data-bs-target="#carousel" data-bs-slide-to={index} className={index === 0 ? 'active' : ''} aria-current={index === 0 ? 'true' : 'false'} aria-label={`Slide ${index + 1}`}></button>
                ))}
            </div>
            <div className="carousel-inner">
                {items.map((item, index) => (
                    <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                        <img
                            src={item.imgURL}
                            className="d-block w-100"
                            alt={item.imgAlt || `Slide ${index + 1}`}
                        />
                    </div>
                ))}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
};

export default Carousel;