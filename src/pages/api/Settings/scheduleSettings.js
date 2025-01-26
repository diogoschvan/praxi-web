export async function listConfigSchedule() {
    try {
        // Aqui você faz a comunicação com o backend real
        const backendResponse = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/settings/schedule-settings`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            }
        )
        const data = await backendResponse.json()

        return data
    } catch (error) {
        console.error('Error fetching events:', error)
        return { success: false, error: 'Error fetching events' }
    }
}

export async function updateConfigSchedule(id, data) {
    try {
        // Aqui você faz a comunicação com o backend real
        const backendResponse = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/settings/schedule-settings/${id}`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(data)
            }
        )
        const response = await backendResponse.json()

        return response
    } catch (error) {
        console.error('Error updating events:', error)
        return { success: false, error: 'Error updating events' }
    }
}
