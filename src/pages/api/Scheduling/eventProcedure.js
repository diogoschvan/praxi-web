const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/${
    typeof window !== 'undefined' ? localStorage.getItem('company_id') : ''
}/register/event-procedures`;

const HEADERS = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${
        typeof window !== 'undefined' ? localStorage.getItem('token') : ''
    }`,
});

async function handleResponse(response) {
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'An error occurred');
    }
    return response.json();
}

export async function postEventProcedure(eventProcedure) {
    try {
        const response = await fetch(BASE_URL, {
            method: 'POST',
            headers: HEADERS(),
            body: JSON.stringify(eventProcedure),
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Error creating event:', error);
        return { success: false, error: error.message };
    }
}

export async function listEventProcedures() {
    try {
        const response = await fetch(BASE_URL, {
            method: 'GET',
            headers: HEADERS(),
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Error fetching events:', error);
        return { success: false, error: error.message };
    }
}

export async function getEventProcedure(id) {
    try {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: 'GET',
            headers: HEADERS(),
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Error fetching event:', error);
        return { success: false, error: error.message };
    }
}

export async function updateEventProcedure(id, eventProcedure) {
    try {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: 'PUT',
            headers: HEADERS(),
            body: JSON.stringify(eventProcedure),
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Error updating event:', error);
        return { success: false, error: error.message };
    }
}

export async function deleteEventProcedure(id) {
    try {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: 'DELETE',
            headers: HEADERS(),
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Error deleting event:', error);
        return { success: false, error: error.message };
    }
}
