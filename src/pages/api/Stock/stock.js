const getBaseUrl = (endpoint) => {
    if (typeof window !== 'undefined') {
        return `${process.env.NEXT_PUBLIC_API_URL}/api/${localStorage.getItem('company_id')}/stock/${endpoint}`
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

// Products

export async function listProducts() {
    try {
        const response = await fetch(getBaseUrl('products'), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching products:', error)
        return { success: false, error: error.message || 'Error fetching products' }
    }
}

export async function getProduct(id) {
    try {
        const response = await fetch(getBaseUrl(`products/${id}`), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching products:', error)
        return { success: false, error: error.message || 'Error fetching products' }
    }
}

export async function postProduct(data) {
    try {
        const response = await fetch(getBaseUrl('products'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error posting product:', error)
        return { success: false, error: error.message || 'Error posting product' }
    }
}

export async function updateProduct(id, data) {
    try {
        const response = await fetch(getBaseUrl(`products/${id}`), {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error updating product:', error)
        return { success: false, error: error.message || 'Error updating product' }
    }
}

export async function deleteProduct(id) {
    try {
        const response = await fetch(getBaseUrl(`products/${id}`), {
            method: 'DELETE',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error deleting product:', error)
        return { success: false, error: error.message || 'Error deleting product' }
    }
}

// Categories

export async function listProductCategories(filter = null) {
    let baseUrl = getBaseUrl('product-categories')

    if (filter) {
        const queryParams = new URLSearchParams(filter).toString()
        baseUrl = `${baseUrl}?${queryParams}`
    }

    try {
        const response = await fetch(baseUrl, {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching product categories:', error)
        return { success: false, error: error.message || 'Error fetching product categories' }
    }
}

export async function getProductCategory(id) {
    try {
        const response = await fetch(getBaseUrl(`product-categories/${id}`), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching product categories:', error)
        return { success: false, error: error.message || 'Error fetching product categories' }
    }
}

export async function postProductCategory(data) {
    try {
        const response = await fetch(getBaseUrl('product-categories'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error posting product category:', error)
        return { success: false, error: error.message || 'Error posting product category' }
    }
}

export async function updateProductCategory(id, data) {
    try {
        const response = await fetch(getBaseUrl(`product-categories/${id}`), {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error posting product category:', error)
        return { success: false, error: error.message || 'Error posting product category' }
    }
}

export async function deleteProductCategory(id) {
    try {
        const response = await fetch(getBaseUrl(`product-categories/${id}`), {
            method: 'DELETE',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching product categories:', error)
        return { success: false, error: error.message || 'Error fetching product categories' }
    }
}

// Suppliers

export async function listSuppliers(filter = null) {
    let baseUrl = getBaseUrl('product-categories')

    if (filter) {
        const queryParams = new URLSearchParams(filter).toString()
        baseUrl = `${baseUrl}?${queryParams}`
    }

    try {
        const response = await fetch(baseUrl, {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching suppliers:', error)
        return { success: false, error: error.message || 'Error fetching suppliers' }
    }
}

export async function getSupplier() {
    try {
        const response = await fetch(getBaseUrl('suppliers'), {
            method: 'GET',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error fetching suppliers:', error)
        return { success: false, error: error.message || 'Error fetching suppliers' }
    }
}

export async function postSupplier(data) {
    try {
        const response = await fetch(getBaseUrl('suppliers'), {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error posting supplier:', error)
        return { success: false, error: error.message || 'Error posting supplier' }
    }
}

export async function updateSupplier(id, data) {
    try {
        const response = await fetch(getBaseUrl(`suppliers/${id}`), {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(data)
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error updating supplier:', error)
        return { success: false, error: error.message || 'Error updating supplier' }
    }
}

export async function deleteSupplier(id) {
    try {
        const response = await fetch(getBaseUrl(`suppliers/${id}`), {
            method: 'DELETE',
            headers: getHeaders()
        })
        return await handleResponse(response)
    } catch (error) {
        console.error('Error deleting supplier:', error)
        return { success: false, error: error.message || 'Error deleting supplier' }
    }
}
