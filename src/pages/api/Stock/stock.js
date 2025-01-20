export async function getProducts() {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/stock/products`, {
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

export async function postProduct(data) {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/stock/products`, {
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

export async function updateProduct(id, data) {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/stock/products/${id}`, {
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

export async function deleteProduct(id) {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/stock/products/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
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

export async function getProductCategories() {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/stock/product-categories`, {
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

export async function postProductCategory(data) {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/stock/product-categories`, {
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

export async function getSuppliers() {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/stock/suppliers`, {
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
