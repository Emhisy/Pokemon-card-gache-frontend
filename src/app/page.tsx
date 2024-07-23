/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import InvocationComponent from './components/invocation.component';
import PreInvocationComponent from './components/pre_invocation.component';
import ResultInvocationComponent from './components/result_invocation.component';
import CardInterface from './interface/card.interface';

export default function Home() {
    const [results, setResults] = useState<CardInterface[]>([]);
    // return (
    //     <>
    //         {CardComponent(
    //             'https://images.pokemontcg.io/swsh11tg/TG03_hires.png',
    //             'rare ultra'
    //         )}
    //     </>
    // );
    // return (
    //     <>
    //         {CardComponent(
    //             'https://images.pokemontcg.io/swshp/SWSH127_hires.png',
    //             'rare holo cosmos'
    //         )}
    //     </>
    // );
    // return (
    //     <>
    //         {CardComponent(
    //             'https://images.pokemontcg.io/pgo/11_hires.png',
    //             'radiant rare'
    //         )}
    //     </>
    // );
    // return (
    //     <>
    //         {CardComponent(
    //             'https://images.pokemontcg.io/swsh11tg/TG03_hires.png',
    //             'trainer gallery rare holo'
    //         )}
    //     </>
    // );
    const invocation = () => {
        setResults(InvocationComponent());
    };
    const invocationButton = (
        <button
            className="text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
            onClick={invocation}
        >
            invoke
        </button>
    );

    if (!results.length) {
        return <div>{PreInvocationComponent(invocationButton)}</div>;
    } else {
        return <div>{ResultInvocationComponent(results)}</div>;
    }
}
