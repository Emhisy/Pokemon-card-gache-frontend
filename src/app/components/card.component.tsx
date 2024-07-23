/* eslint-disable @next/next/no-img-element */
'use client';

import { useState, MouseEvent, useCallback, useEffect } from 'react';
import { CardRarity } from '../types/card.type';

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

export default function CardComponent(
    key: string | number,
    url: string,
    rarity: CardRarity = 'common'
) {
    // const [fromCenter, setFromCenter] = useState(0);
    const cardRarityOpacity: { [key in CardRarity]: number } = {
        common: 1,
        uncommon: 2,
        holographique: 2,
        double_rare: 2,
        illustration_rare: 2,
        hyper_rare: 5,
        ultra_rare: 2,
        speciale_illustration_rare: 2,
        'radiant rare': 2,
        'rare holo cosmos': 4,
        'trainer gallery rare holo': 3,
    };

    const onMouseMove = () => {};
    // eslint-disable-next-line react-hooks/exhaustive-deps
    // const onMouseMove = useCallback(
    //     throttle((e: MouseEvent<HTMLDivElement>) => {
    //         const card = e.currentTarget;
    //         const box = card.getBoundingClientRect();
    //         const w = card.clientWidth;
    //         const h = card.clientHeight;

    //         let fromTop = e.clientY - box.top;
    //         let fromLeft = e.clientX - box.left;

    //         let X = fromLeft / w;
    //         let Y = fromTop / h;

    //         let r_x = -(X - 0.5) * 26;
    //         let r_y = (Y - 0.5) * 26;

    //         let bg_x = 40 + 20 * X;
    //         let bg_y = 40 + 20 * Y;

    //         const centerX = box.width / 2;
    //         const centerY = box.height / 2;

    //         setFromCenter(
    //             (Math.abs(centerX - fromLeft) / centerX +
    //                 Math.abs(centerY - fromTop) / centerY) /
    //                 (cardRarityOpacity[rarity] ?? 2)
    //         );

    //         document.documentElement.style.setProperty(
    //             '--x',
    //             (100 * X).toFixed(2) + '%'
    //         );
    //         document.documentElement.style.setProperty(
    //             '--y',
    //             (100 * Y).toFixed(2) + '%'
    //         );

    //         document.documentElement.style.setProperty(
    //             '--bg-x',
    //             bg_x.toFixed(2) + '%'
    //         );
    //         document.documentElement.style.setProperty(
    //             '--bg-y',
    //             bg_y.toFixed(2) + '%'
    //         );

    //         document.documentElement.style.setProperty(
    //             '--r-x',
    //             r_x.toFixed(2) + 'deg'
    //         );
    //         document.documentElement.style.setProperty(
    //             '--r-y',
    //             r_y.toFixed(2) + 'deg'
    //         );
    //         document.documentElement.style.setProperty('--transition', '');

    //         document.documentElement.style.setProperty(
    //             '--pointer-from-top',
    //             fromTop.toFixed(0) + '%'
    //         );
    //         document.documentElement.style.setProperty(
    //             '--pointer-from-left',
    //             fromLeft.toFixed(0) + '%'
    //         );

    //         document.documentElement.style.setProperty(
    //             '--pointer-from-center',
    //             (
    //                 (Math.abs(centerX - fromLeft) / centerX +
    //                     Math.abs(centerY - fromTop) / centerY) /
    //                 2
    //             ).toFixed(2)
    //         );
    //     }, 30),
    //     []
    // );

    const onMouseLeave = () => {
        return;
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
            // setFromCenter(0);

            document.documentElement.style.setProperty(
                '--transition',
                'transform 0.4s ease-out'
            );
        }, 1000);
    };

    return (
        <div
            className="card fire relative rounded-xl bg-white transition-transform duration-400 ease-out will-change-transform"
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            data-rarity={rarity}
            key={key}
        >
            <div className="card__wrapper">
                <div className="card__3d relative">
                    <div
                        className="card__image"
                        style={{
                            width: 300,
                            height: 417,
                        }}
                    >
                        <img src={url} alt="card" />
                    </div>
                    <div
                        className="card__layer1 absolute rounded-xl top-0 left-0 w-full h-full pointer-events-none"
                        style={
                            {
                                // opacity: fromCenter ?? 0,
                            }
                        }
                    ></div>
                    <div
                        className="card__layer2 absolute rounded-xl top-0 left-0 w-full h-full pointer-events-none"
                        style={
                            {
                                // opacity: fromCenter ?? 0,
                            }
                        }
                    ></div>
                </div>
            </div>
        </div>
    );
}
