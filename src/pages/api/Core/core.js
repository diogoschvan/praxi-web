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

export async function listPermissions(data = {}) {
    try {
        const permissionIds = Array.isArray(data.permission_ids) ? data.permission_ids : []

        const params = new URLSearchParams()
        permissionIds.forEach((id) => params.append('permission_id[]', id))

        const url = getBaseUrl(`permissions${params.toString() ? `?${params.toString()}` : ''}`)

        const response = await fetch(url, {
            method: 'GET',
            headers: getHeaders()
        })

        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching permissions:', error);
        return { success: false, error: error.message || 'Erro ao buscar permissões' }
    }
}
