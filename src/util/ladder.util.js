import { getDataFromBackend } from '../components/backend_call.component';

export const getLadder = async () => {
    const response = await getDataFromBackend('/ladder', {}, 'GET', true);
    return await response;
};
