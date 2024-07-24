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
    return (
        <div className="flex justify-center items-center min-h-screen p-4 bg-gray-100">
            <div className="flex flex-wrap gap-6 justify-center">
                {formatResults(results)}
            </div>
        </div>
    );
}
