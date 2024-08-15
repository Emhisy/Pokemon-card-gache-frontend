import { useCallback, useEffect, useState } from 'react';
import { CardComponent } from '..';
import { getCardsOwnUtil } from '../../util';

export const CardOwnedComponent = () => {
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [offset, setOffset] = useState(0);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        const newResults = await getCardsOwnUtil(offset);
        setResults((prevResults) => [...prevResults, ...newResults]);
        setIsLoading(false);
    }, [offset]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight;
            const threshold = document.body.scrollHeight * 0.75;

            if (scrollPosition >= threshold && !isLoading) {
                // Ensure we only update offset if loading is not in progress
                setOffset((prevOffset) => prevOffset + 20);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isLoading]);

    // Format results for rendering
    const formatResults = (cards) => {
        return cards.map((card, index) => (
            <div className="mb-12 " key={index}>
                <CardComponent card={card} flipped={false} />
            </div>
        ));
    };

    return (
        <>
            <div className="flex justify-center items-center min-h-screen sm:pt-20 sm:mt-0 mt-4">
                <div className="flex flex-wrap gap-6 justify-center">
                    {formatResults(results)}
                </div>
            </div>
        </>
    );
};
