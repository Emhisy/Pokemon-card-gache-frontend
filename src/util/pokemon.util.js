import { getDataFromBackend } from './';

const summonPokemonUtil = async () => {
    localStorage.setItem('lastTimeSummon', Math.floor(Date.now() / 1000));
    const response = await getDataFromBackend(
        '/pokemons/summon',
        {},
        'POST',
        true
    );
    return await response;
};

const keepPokemonUtil = async (pokemonIdToKeep, pokemonIdToReplace = null) => {
    const response = await getDataFromBackend(
        '/users/pokemons/keep',
        { pokemonIdToKeep, pokemonIdToReplace },
        'POST',
        true
    );
    return await response;
};

const getPokemonUtil = async () => {
    const response = await getDataFromBackend(
        '/users/pokemons',
        {},
        'GET',
        true
    );
    return await response;
};

export { getPokemonUtil, keepPokemonUtil, summonPokemonUtil };
