import { useEffect, useState, useCallback } from 'react';
import { CardComponent } from './';
import { getMyCards } from '../util';

export const CardOwnedComponent = () => {
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [offset, setOffset] = useState(0);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        const newResults = await getMyCards(offset);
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
    const formatResults = (results) => {
        return results.map((result, index) => (
            <div className="m-12 " key={index}>
                <CardComponent
                    imageUrl={result.image}
                    CardRarity={result.rarity}
                    flipped={false}
                />
            </div>
        ));
    };

    return (
        <>
            <div className="flex justify-center items-center min-h-screen p-4 ">
                <div className="flex flex-wrap gap-6 justify-center mt-10">
                    {formatResults(results)}
                </div>
                {isLoading && (
                    <div className="text-center mt-4">Loading...</div>
                )}
            </div>
        </>
    );
};
