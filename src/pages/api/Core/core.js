const getBaseUrl = (endpoint) => {
    if (typeof window !== 'undefined') {
        return `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/settings/${endpoint}`;
    }
    return '';
};

const getHeaders = () => {
    if (typeof window !== 'undefined') {
        return {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`
        };
    }
    return {
        'Content-Type': 'application/json'
    };
};

const handleResponse = async (response) => {
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Network response was not ok');
    }
    return response.json();
};

export async function listPermissions() {
    try {
        const response = await fetch(getBaseUrl('permissions'), {
            method: 'GET',
            headers: getHeaders()
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Error fetching users:', error);
        return { success: false, error: error.message || 'Error fetching users' };
    }
}