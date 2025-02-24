const getBaseUrl = (endpoint) => {
    if (typeof window !== 'undefined') {
        return `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/register/${endpoint}`
    }
    return ''
}

const getHeaders = () => {
    if (typeof window !== 'undefined') {
        return {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
    }
    return {
        'Content-Type': 'application/json'
    }
}

const handleResponse = async (response) => {
    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'An error occurred')
    }
    return response.json()
}

export async function postEventProcedure(eventProcedure) {
    try {
        const response = await fetch(getBaseUrl('event-procedures'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(eventProcedure)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error creating event:', error)
        return { success: false, error: error.message }
    }
}

export async function listEventProcedures(filters) {
    try {
        const queryParams = new URLSearchParams()

        const appendQueryParam = (key, value) => {
            if (value !== null && value !== undefined) {
                queryParams.append(key, String(value))
            }
        }

        if (filters) {
            if (filters.filter) {
                Object.entries(filters.filter).forEach(([key, value]) => {
                    appendQueryParam(key, value)
                })
            }

            appendQueryParam('search_query', filters.searchQuery)
            appendQueryParam('page', filters.page)
            appendQueryParam('per_page', filters.perPage)
        }

        let url = null
        if (filters?.url) {
            const separator = filters.url.includes('?') ? '&' : '?'
            url = `${filters.url}${separator}${queryParams.toString()}`
        } else {
            url = `${getBaseUrl('event-procedures')}?${queryParams.toString()}`
        }

        const response = await fetch(url, {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching events:', error)
        return { success: false, error: error.message }
    }
}

export async function getEventProcedure(id) {
    try {
        const response = await fetch(getBaseUrl(`event-procedures/${id}`), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching event:', error)
        return { success: false, error: error.message }
    }
}

export async function updateEventProcedure(id, eventProcedure) {
    try {
        const response = await fetch(getBaseUrl(`event-procedures/${id}`), {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(eventProcedure)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error updating event:', error)
        return { success: false, error: error.message }
    }
}

export async function deleteEventProcedure(id) {
    try {
        const response = await fetch(getBaseUrl(`event-procedures/${id}`), {
            method: 'DELETE',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error deleting event:', error)
        return { success: false, error: error.message }
    }
}
