const getBaseUrl = () => {
    if (typeof window !== 'undefined') {
        return `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/register/clients`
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
        throw new Error(errorData.message || 'Network response was not ok')
    }
    return response.json()
}

export async function listClients(filters) {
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
            url = `${getBaseUrl()}?${queryParams.toString()}`
        }

        const response = await fetch(url, {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching clients:', error)
        return { success: false, error: error.message || 'Error fetching clients' }
    }
}

export async function getClient(id) {
    try {
        const response = await fetch(`${getBaseUrl()}/${id}`, {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching client:', error)
        return { success: false, error: error.message || 'Error fetching client' }
    }
}

export async function postClient(data) {
    try {
        const response = await fetch(getBaseUrl(), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error posting client:', error)
        return { success: false, error: error.message || 'Error posting client' }
    }
}

export async function updateClient(id, data) {
    try {
        const response = await fetch(`${getBaseUrl()}/${id}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error updating client:', error)
        return { success: false, error: error.message || 'Error updating client' }
    }
}

export async function deleteClient(id) {
    try {
        const response = await fetch(`${getBaseUrl()}/${id}`, {
            method: 'DELETE',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error deleting client:', error)
        return { success: false, error: error.message || 'Error deleting client' }
    }
}
