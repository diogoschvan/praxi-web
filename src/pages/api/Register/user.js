export async function getUser() {
    try {
        // Aqui você faz a comunicação com o backend real
        const backendResponse = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/register/users/${localStorage.getItem('user_id')}`,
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

export async function getProfessionals() {
    try {
        // Aqui você faz a comunicação com o backend real
        const backendResponse = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/register/users/professionals`,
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
