import { getDataFromBackend } from './';

const getLadder = async () => {
    const response = await getDataFromBackend('/ladder', {}, 'GET', true);
    return await response;
};

export { getLadder };
