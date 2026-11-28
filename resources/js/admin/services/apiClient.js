const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? '';

export async function getJson(endpoint, { signal } = {}) {
    const response = await fetch(`${apiBaseUrl}${endpoint}`, {
        method: 'GET',
        headers: {
            Accept: 'application/json',
            ...getAuthorizationHeader(),
        },
        credentials: 'include',
        signal,
    });

    let payload;

    try {
        payload = await response.json();
    } catch {
        throw new Error('The server returned an invalid response.');
    }

    if (!response.ok) {
        throw new Error(payload?.message || 'The request could not be completed.');
    }

    return payload;
}

function getAuthorizationHeader() {
    const token = window.localStorage.getItem('access_token');

    return token ? { Authorization: `Bearer ${token}` } : {};
}
