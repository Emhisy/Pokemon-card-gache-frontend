import { useEffect, useState } from 'react';
import { CardComponent, LoadingComponent } from '../';
import { getLadder } from '../../util';

const LadderComponent = () => {
    const [ladder, setLadder] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadInformation = async () => {
            setLadder(await getLadder());
            setIsLoading(false);
        };
        loadInformation();
    }, []);

    const formatResults = (results) => {
        return results.map((card, index) => {
            return (
                <div className="m-12 " key={index}>
                    <div
                        className="mb-12 py-2 px-6 bg-white text-xl text-gray-800 font-bold rounded border-b-2 border-green-500  shadow-md items-center font-space-mono"
                        id="username"
                    >
                        {card.pseudo.substr(0, 15)}
                    </div>
                    <CardComponent card={card} flipped={false} />
                </div>
            );
        });
    };
    if (isLoading) {
        return <LoadingComponent />;
    }
    return (
        <>
            <div className="mx-auto mb-5 py-2 px-6 text-center text-3xl font-semibold bg-white  text-gray-800 rounded border-b-2 border-green-500 w-fit font-space-mono max-w-max ">
                Les 20 dernières cartes tirées avec une rareté supérieure à
                holo.
            </div>
            <div className="flex justify-center items-center min-h-screen p-4 ">
                <div className="flex flex-wrap gap-6 justify-center">
                    {formatResults(ladder)}
                </div>
            </div>
        </>
    );
};
export { LadderComponent };
