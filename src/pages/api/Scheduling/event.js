export async function postEvent(data) {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/scheduling/events/`, {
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

export async function updateEvent(id, data) {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/scheduling/events/${id}`, {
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

export async function getEvents(startDay, endDay, filters) {
    try {
        let url = `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem(
            'company_id'
        )}/scheduling/events?start_day=${startDay}&end_day=${endDay}`

        if (filters) {
            Object.keys(filters).forEach((key) => {
                url += `&${key}=${filters[key]}`
            })
        }

        const backendResponse = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
        const responseData = await backendResponse.json()

        return responseData
    } catch (error) {
        console.error('Error fetching events:', error)
        return { success: false, error: 'Error fetching events' }
    }
}
