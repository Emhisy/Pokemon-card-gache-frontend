import { getDataFromBackend } from '../components/backend_call.component';

export const invocation = async () => {
    const response = await getDataFromBackend('/invocation', {}, 'POST', true);
    return await response;
};
