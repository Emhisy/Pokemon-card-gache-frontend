import { getDataFromBackend } from '.';

const drawCardUtil = async () => {
    const response = await getDataFromBackend('/cards/pull', {}, 'POST', true);
    return await response;
};

const getCardsOwnUtil = async (offset = 0) => {
    const response = await getDataFromBackend(
        '/users/cards',
        { offset },
        'GET',
        true
    );
    return await response;
};

const getLadder = async () => {
    const response = await getDataFromBackend(
        '/cards/pull/latest',
        {},
        'GET',
        true
    );
    return await response;
};

export { drawCardUtil, getCardsOwnUtil, getLadder };
