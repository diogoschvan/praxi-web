const getBaseUrl = (path = '') => {
    if (typeof window !== 'undefined') {
        return `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/payments/${path}`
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
        throw new Error(errorData.mensagem || 'Erro na autenticação')
    }
    return response.json()
}

export async function subscription(data) {
    try {
        const response = await fetch(getBaseUrl('subscription'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Erro na requisição:', error)
        return { success: false, type: 'error', mensagem: error.message || 'Erro ao tentar fazer login' }
    }
}

export async function getSubscription(subscriptionId) {
    try {
        const response = await fetch(getBaseUrl(`subscription/${subscriptionId}`), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Erro na requisição:', error)
        return { success: false, type: 'error', mensagem: error.message || 'Erro ao tentar fazer login' }
    }
}

export async function cancelSubscription(userId) {
    try {
        const response = await fetch(getBaseUrl(`refund/${userId}`), {
            method: 'POST',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Erro na requisição:', error)
        return { success: false, type: 'error', mensagem: error.message || 'Erro ao tentar fazer login' }
    }
}
