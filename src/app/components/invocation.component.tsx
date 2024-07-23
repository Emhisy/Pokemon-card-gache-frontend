import { scarlet_violet } from '../data/drop';
import { sv6Card } from '../data/sv6';
import CardInterface from '../interface/card.interface';
import { CardRarity } from '../types/card.type';

export default function InvocationComponent() {
    const main = () => {
        let results: CardInterface[] = [];
        for (let dropRate of scarlet_violet.normal) {
            let rarity = getRandomRarity(dropRate);
            let card = getRandomCard(rarity);
            card.rarity = rarity;
            results.push(card);
        }
        return results;
    };

    const getRandomRarity = (rates: { [key: string]: number }): CardRarity => {
        const totalRate = Object.values(rates).reduce(
            (acc, rate) => acc + rate,
            0
        );

        const randomNum = Math.random() * totalRate;

        let cumulativeRate = 0;
        for (const key in rates) {
            cumulativeRate += rates[key];
            if (randomNum < cumulativeRate) {
                return key;
            }
        }

        return 'common';
    };

    const getRandomCard = (rarity: CardRarity = 'common') => {
        const cardsRarity = sv6Card[rarity];
        return cardsRarity[Math.floor(Math.random() * cardsRarity.length)];
    };

    return main();
}
