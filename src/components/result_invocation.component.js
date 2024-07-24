import CardComponent from './card.component';

export default function ResultInvocationComponent(results) {
    const formatResults = (results) => {
        return results.map((result, index) => {
            console.log(result);
            return (
                <div className="m-12 " key={index}>
                    <CardComponent
                        imageUrl={result.images.large}
                        CardRarity={result.rarity}
                    />
                </div>
            );
        });
    };
    const handleBackClick = () => {
        window.location.reload();
    };

    return (
        <>
            <div className="flex justify-center items-center min-h-screen p-4">
                <div className="flex flex-wrap gap-6 justify-center">
                    {formatResults(results)}
                </div>
            </div>

            <button
                className="py-2 px-6 bg-white text-4xl text-gray-800 font-bold rounded border-b-2 border-green-500 hover:border-green-600 hover:bg-green-500 hover:text-white shadow-md inline-flex items-center"
                onClick={handleBackClick}
            >
                Retour
            </button>
        </>
    );
}
