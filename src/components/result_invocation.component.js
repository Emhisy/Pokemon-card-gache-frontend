import { CardComponent } from './';

export const ResultInvocationComponent = ({ results }) => {
    const formatResults = (data) => {
        data = data.sort(() => Math.random() - 0.5);
        return data.map((card, index) => (
            <div className="m-12 " key={index}>
                <CardComponent
                    imageUrl={card.images.large}
                    CardRarity={card.rarity}
                />
            </div>
        ));
    };

    return (
        <>
            <div className="flex justify-center items-center min-h-screen p-4">
                <div className="flex flex-wrap gap-6 justify-center">
                    {formatResults(results)}
                </div>
            </div>
        </>
    );
};
