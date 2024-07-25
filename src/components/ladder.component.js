import { CardComponent } from './';

const LadderComponent = ({ results }) => {
    const formatResults = (results) => {
        return results.map((result, index) => {
            return (
                <div className="m-12 " key={index}>
                    <div
                        className="mb-12 py-2 px-6 bg-white text-xl text-gray-800 font-bold rounded border-b-2 border-green-500  shadow-md items-center font-space-mono"
                        id="username"
                    >
                        {result.pseudo.substr(0, 15)}
                    </div>
                    <CardComponent
                        imageUrl={result.image}
                        CardRarity={result.rarity}
                        flipped={false}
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
export { LadderComponent };
