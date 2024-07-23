import { CardRarity } from '../types/card.type';

export default interface CardInterface {
    id: string;
    images: { small: string; large: string };
    rarity: CardRarity;
}
