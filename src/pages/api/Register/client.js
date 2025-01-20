export async function getClients() {
    try {
        // Aqui você faz a comunicação com o backend real
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/register/clients/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
        const data = await backendResponse.json()
        return data
    } catch (error) {
        console.error('Error fetching events:', error)
        return { success: false, error: 'Error fetching events' }
    }
}

export async function postClient(data) {
    try {
        // Aqui você faz a comunicação com o backend real
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/register/clients`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(data)
        })
        if (!backendResponse.ok) {
            throw new Error('Network response was not ok')
        }

        const responseData = await backendResponse.json()
        return responseData
    } catch (error) {
        console.error('Error fetching events:', error)
        return { success: false, error: 'Error fetching events' }
    }
}

export async function updateClient(id, data) {
    try {
        // Aqui você faz a comunicação com o backend real
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/register/clients/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(data)
        })

        if (!backendResponse.ok) {
            throw new Error('Network response was not ok')
        }

        const responseData = await backendResponse.json()
        return responseData
    } catch (error) {
        console.error('Error fetching events:', error)
        return { success: false, error: 'Error fetching events' }
    }
}
