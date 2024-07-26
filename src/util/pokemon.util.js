import { getDataFromBackend } from '.';

const summonPokemonUtil = async () => {
    localStorage.setItem('lastTimeSummon', Math.floor(Date.now() / 1000));
    const response = await getDataFromBackend('/summon', {}, 'POST', true);
    return await response;
};

const keepPokemonUtil = async () => {
    const response = await getDataFromBackend(
        '/users/pokemon/keep',
        {},
        'POST',
        true
    );
    return await response;
};

const getPokemonUtil = async () => {
    const response = await getDataFromBackend(
        '/users/pokemon',
        {},
        'GET',
        true
    );
    return await response;
};

export { summonPokemonUtil, keepPokemonUtil, getPokemonUtil };
