import CardInterface from './card.interface';

export default interface SetInterface {
    common: Partial<CardInterface>[];
    uncommon: Partial<CardInterface>[];
    double_rare: Partial<CardInterface>[];
    holographique: Partial<CardInterface>[];
    ace_spec_rare: Partial<CardInterface>[];
    illustration_rare: Partial<CardInterface>[];
    ultra_rare: Partial<CardInterface>[];
    speciale_illustration_rare: Partial<CardInterface>[];
    hyper_rare: Partial<CardInterface>[];
}
