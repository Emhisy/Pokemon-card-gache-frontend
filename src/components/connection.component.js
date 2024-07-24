import { getDataFromBackend } from './backend_call.component';

export async function ConnectionComponent(sessionId) {
    const saveSessionId = async (value) => {
        value =
            value ?? document.getElementById('sessionId')?.textContent ?? '';
        if (!value) {
            localStorage.removeItem('SessionId');
            return false;
        }

        localStorage.setItem('SessionId', value);

        try {
            const response = await getDataFromBackend(
                '/login',
                { sessionId },
                'POST',
                true
            );

            if (!response?.discordId && !response?.pseudo) {
                localStorage.removeItem('SessionId');
                return false;
            }

            localStorage.setItem('pseudo', await response?.pseudo);
            localStorage.setItem('lastTimePull', await response?.lastTimePull);
            return true;
        } catch {
            localStorage.removeItem('SessionId');
            return false;
        }
    };

    sessionId = sessionId ?? localStorage.getItem('SessionId') ?? '';

    return await saveSessionId(sessionId);
}
