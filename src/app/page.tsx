/* eslint-disable @next/next/no-img-element */
'use client';

import CardComponent from './components/card.component';

export default function Home() {
    // return <>{CardComponent('rare ultra')}</>;
    // return <>{CardComponent('rare holo cosmos')}</>;
    // return <>{CardComponent('radiant rare')}</>;
    return (
        <>
            {CardComponent(
                'trainer gallery rare holo',
                'https://images.pokemontcg.io/swsh11tg/TG03_hires.png'
            )}
        </>
    );
}
//
