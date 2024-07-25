import { getDataFromBackend } from '.';

const getInvocation = async () => {
    const response = await getDataFromBackend('/invocation', {}, 'POST', true);
    return await response;
};

const getMyCards = async (offset = 0) => {
    const response = await getDataFromBackend(
        '/users/cards',
        { offset },
        'GET',
        true
    );
    return await response;
};

export { getInvocation, getMyCards };
