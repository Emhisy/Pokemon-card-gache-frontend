/* eslint-disable @next/next/no-img-element */
'use client';

import { useState, MouseEvent, useCallback, useEffect } from 'react';

function throttle<T extends (...args: any[]) => any>(
    func: T,
    delay: number
): (...args: Parameters<T>) => void {
    let lastCall = 0;
    return (...args: Parameters<T>) => {
        const now = new Date().getTime();
        if (now - lastCall < delay) {
            return;
        }
        lastCall = now;
        func(...args);
    };
}

export default function CardComponent(rarity: String) {
    const [fromCenter, setFromCenter] = useState(0);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const onMouseMove = useCallback(
        throttle((e: MouseEvent<HTMLDivElement>) => {
            const card = e.currentTarget;
            const box = card.getBoundingClientRect();
            const w = card.clientWidth;
            const h = card.clientHeight;

            let X = (e.clientX - box.left) / w;
            let Y = (e.clientY - box.top) / h;

            let r_x = -(X - 0.5) * 26;
            let r_y = (Y - 0.5) * 26;

            let bg_x = 40 + 20 * X;
            let bg_y = 40 + 20 * Y;

            document.documentElement.style.setProperty('--x', 100 * X + '%');
            document.documentElement.style.setProperty('--y', 100 * Y + '%');

            document.documentElement.style.setProperty('--bg-x', bg_x + '%');
            document.documentElement.style.setProperty('--bg-y', bg_y + '%');

            document.documentElement.style.setProperty('--r-x', r_x + 'deg');
            document.documentElement.style.setProperty('--r-y', r_y + 'deg');
            document.documentElement.style.setProperty('--transition', '');

            const centerX = box.width / 2;
            const centerY = box.height / 2;

            setFromCenter(
                (Math.abs(centerX - (e.clientX - box.left)) / centerX +
                    Math.abs(centerY - (e.clientY - box.top)) / centerY) /
                    5
            );

            document.documentElement.style.setProperty(
                '--pointer-from-center',
                (
                    (Math.abs(centerX - (e.clientX - box.left)) / centerX +
                        Math.abs(centerY - (e.clientY - box.top)) / centerY) /
                    2
                ).toString()
            );
        }, 30),
        []
    );

    const onMouseLeave = () => {
        // Use CSS transition to smoothly reset the transform and other properties
        setTimeout(() => {
            document.documentElement.style.setProperty('--x', '0%');
            document.documentElement.style.setProperty('--y', '0%');

            document.documentElement.style.setProperty('--bg-x', '0%');
            document.documentElement.style.setProperty('--bg-y', '0%');

            document.documentElement.style.setProperty('--r-x', '0deg');
            document.documentElement.style.setProperty('--r-y', '0deg');

            document.documentElement.style.setProperty(
                '--pointer-from-center',
                '0'
            );
            setFromCenter(0);

            document.documentElement.style.setProperty(
                '--transition',
                'transform 0.4s ease-out'
            );
        }, 1000);
    };

    return (
        <main id="app">
            <section className="cards">
                <div
                    className="card relative rounded-xl bg-white transition-transform duration-400 ease-out will-change-transform"
                    onMouseMove={onMouseMove}
                    onMouseLeave={onMouseLeave}
                    data-rarity={rarity}
                >
                    <div className="card__wrapper">
                        <div className="card__3d relative">
                            <div
                                className="card__image"
                                style={{
                                    height: 534,
                                    width: 383,
                                }}
                            >
                                <img
                                    src="https://images.pokemontcg.io/swsh6/196_hires.png"
                                    alt="card"
                                />
                            </div>
                            <div className="card__layer1 absolute rounded-xl top-0 left-0 w-full h-full pointer-events-none"></div>
                            <div
                                className="card__layer2 absolute rounded-xl top-0 left-0 w-full h-full pointer-events-none"
                                style={{
                                    opacity: fromCenter,
                                }}
                            ></div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
