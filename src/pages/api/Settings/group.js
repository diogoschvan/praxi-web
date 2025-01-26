const getBaseUrl = (endpoint) => {
    if (typeof window !== 'undefined') {
        return `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/settings/${endpoint}`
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

export async function listGroups() {
    try {
        const response = await fetch(getBaseUrl('groups'), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching groups:', error)
        return { success: false, error: error.message || 'Error fetching groups' }
    }
}

export async function getGroup(id) {
    try {
        const response = await fetch(getBaseUrl(`groups/${id}`), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching group:', error)
        return { success: false, error: error.message || 'Error fetching group' }
    }
}

export async function postGroup(group) {
    try {
        const response = await fetch(getBaseUrl('groups'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(group)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error creating group:', error)
        return { success: false, error: error.message || 'Error creating group' }
    }
}

export async function updateGroup(id, group) {
    try {
        const response = await fetch(getBaseUrl(`groups/${id}`), {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(group)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error updating group:', error)
        return { success: false, error: error.message || 'Error updating group' }
    }
}

export async function deleteGroup(id) {
    try {
        const response = await fetch(getBaseUrl(`groups/${id}`), {
            method: 'DELETE',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error deleting group:', error)
        return { success: false, error: error.message || 'Error deleting group' }
    }
}

// Permissions

export async function getPermissionsGroup(id) {
    try {
        const response = await fetch(getBaseUrl(`groups/${id}/permissions`), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching user:', error)
        return { success: false, error: error.message || 'Error fetching user' }
    }
}

export async function assignPermissionsToGroup(id, permissions) {
    try {
        const response = await fetch(getBaseUrl(`groups/${id}/permissions`), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(permissions)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error creating permissions:', error)
        return { success: false, error: error.message || 'Error creating permissions' }
    }
}

export async function updateGroupPermissions(id, permissions) {
    try {
        const response = await fetch(getBaseUrl(`groups/${id}/permissions`), {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(permissions)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error updating permissions:', error)
        return { success: false, error: error.message || 'Error updating permissions' }
    }
}

export async function deleteGroupPermissions(id) {
    try {
        const response = await fetch(getBaseUrl(`groups/${id}/permissions`), {
            method: 'DELETE',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error deleting permissions:', error)
        return { success: false, error: error.message || 'Error deleting permissions' }
    }
}
