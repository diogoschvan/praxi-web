export async function login({ username, password }) {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password }) // Definindo o body da requisição
        })

        if (!backendResponse.ok) {
            throw new Error('Erro na autenticação')
        }

        return backendResponse.json()
    } catch (error) {
        console.error('Erro na requisição:', error)
        return { success: false, error: 'Erro ao tentar fazer login' }
    }
}