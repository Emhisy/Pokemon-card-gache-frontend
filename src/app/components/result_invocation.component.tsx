import CardComponent from './card.component';
import CardInterface from '../interface/card.interface';

export default function ResultInvocationComponent(results: CardInterface[]) {
    const formatResults = (results: CardInterface[]) => {
        let index = 0;
        return results.map((result: CardInterface) => {
            index++;
            return CardComponent(result.id, result.images.large, result.rarity);
        });
    };
    return (
        <>
            <div className="flex flex-wrap">{formatResults(results)}</div>
        </>
    );
}
