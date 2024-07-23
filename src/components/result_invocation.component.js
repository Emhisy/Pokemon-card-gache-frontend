import CardComponent from './card.component';

export default function ResultInvocationComponent(results) {
    const formatResults = (results) => {
        let index = 0;
        return results.map((result) => {
            index++;
            return CardComponent(index, result.images.large, result.rarity);
        });
    };
    return (
        <>
            <div className="flex flex-wrap">{formatResults(results)}</div>
        </>
    );
}
