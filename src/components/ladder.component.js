import CardComponent from './card.component';

export const Ladder = ({ results }) => {
    const formatResults = (results) => {
        return results.map((result, index) => {
            return (
                <div className="m-12 " key={index}>
                    <div className="mb-5 text-center text-lg font-semibold">
                        {result.pseudo}
                    </div>
                    <CardComponent
                        imageUrl={result.image}
                        CardRarity={result.rarity}
                    />
                </div>
            );
        });
    };
    return (
        <>
            <div className="mb-5 text-center text-lg font-semibold">
                20 dernières cartes tirer avec une rareté au dessus de holo
            </div>
            <div className="flex justify-center items-center min-h-screen p-4 ">
                <div className="flex flex-wrap gap-6 justify-center">
                    {formatResults(results)}
                </div>
            </div>
        </>
    );
};
