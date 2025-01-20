export async function getEventRecurrences() {
    try {
        // Aqui você faz a comunicação com o backend real
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/scheduling/events/recurrences`, {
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
