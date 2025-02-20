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
        throw new Error(errorData.message || 'Network response was not ok')
    }
    return response.json()
}

export async function listUsers(filters) {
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
            url = `${getBaseUrl('users')}?${queryParams.toString()}`
        }
        
        const response = await fetch(url, {
            method: 'GET',
            headers: getHeaders()
        })

        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching users:', error)
        return { success: false, error: error.message || 'Error fetching users' }
    }
}

export async function getUser(id) {
    try {
        const response = await fetch(getBaseUrl(`users/${id}`), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching user:', error)
        return { success: false, error: error.message || 'Error fetching user' }
    }
}

export async function postUser(data) {
    try {
        const response = await fetch(getBaseUrl('users'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error posting user:', error)
        return { success: false, error: error.message || 'Error posting user' }
    }
}

export async function updateUser(id, data) {
    try {
        const response = await fetch(getBaseUrl(`users/${id}`), {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error updating user:', error)
        return { success: false, error: error.message || 'Error updating user' }
    }
}

export async function deleteUser(id) {
    try {
        const response = await fetch(getBaseUrl(`users/${id}`), {
            method: 'DELETE',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error deleting user:', error)
        return { success: false, error: error.message || 'Error deleting user' }
    }
}

export async function listProfessionals() {
    try {
        const response = await fetch(getBaseUrl('users/professionals'), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching users:', error)
        return { success: false, error: error.message || 'Error fetching users' }
    }
}

// Permissoes

export async function getUserPermissions(id) {
    try {
        const response = await fetch(getBaseUrl(`users/${id}/permissions`), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching user:', error)
        return { success: false, error: error.message || 'Error fetching user' }
    }
}

export async function assignPermissionsToUser(id, data) {
    try {
        const response = await fetch(getBaseUrl(`users/${id}/permissions`), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error posting user:', error)
        return { success: false, error: error.message || 'Error posting user' }
    }
}

export async function updateUserPermissions(id, data) {
    try {
        const response = await fetch(getBaseUrl(`users/${id}/permissions`), {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error updating user:', error)
        return { success: false, error: error.message || 'Error updating user' }
    }
}
