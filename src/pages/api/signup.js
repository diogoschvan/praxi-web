export async function signup(userData) {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData) // Definindo o body da requisição
        })

        if (!backendResponse.ok) {
            throw new Error('Erro no cadastro')
        }

        return backendResponse.json()
    } catch (error) {
        console.error('Erro na requisição:', error)
        return { success: false, error: 'Erro ao tentar fazer login' }
    }
}
