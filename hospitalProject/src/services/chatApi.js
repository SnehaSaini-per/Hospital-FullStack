const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:2000').replace(/\/$/, '');

export async function sendMessageToDrSneha({ message, history, context, signal }) {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message, history, context }),
        signal
    });

    let data = {};
    try {
        data = await response.json();
    } catch {
        data = {};
    }

    if (!response.ok) {
        const error = new Error(data.message || 'Unable to connect to Dr. Sneha right now.');
        error.status = response.status;
        error.code = data.code;
        throw error;
    }

    return data;
}
