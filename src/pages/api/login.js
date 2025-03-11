export async function login({ username, password }) {
    try {
        const backendResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const response = await backendResponse.json(); // Converte a resposta da API em JSON

        // Se a resposta não for bem-sucedida, retorna o erro da API
        if (!backendResponse.ok) {
            return { success: false, type: "error", mensagem: response.mensagem || 'Erro na autenticação' };
        }

        return response;
    } catch (error) {
        console.error('Erro na requisição:', error);
        return { success: false, type: "error", mensagem: 'Erro ao tentar fazer login' };
    }
}