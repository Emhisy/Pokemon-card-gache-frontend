import { getDataFromBackend } from '.';

const drawCardUtil = async () => {
    localStorage.setItem('lastTimePull', Math.floor(Date.now() / 1000));
    const response = await getDataFromBackend('/invocation', {}, 'POST', true);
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
    const response = await getDataFromBackend('/ladder', {}, 'GET', true);
    return await response;
};

export { drawCardUtil, getCardsOwnUtil, getLadder };
