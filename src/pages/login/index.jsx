import { useState } from 'react'
import { useRouter } from 'next/router'
import { login } from '@/pages/api/login'
import jwt from 'jsonwebtoken';

export default function LoginForm() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()

    const handleSubmit = async (event) => {
        event.preventDefault()
        try {
            const output = await login({ username, password })
            if (output?.data?.token) {
                // Salvar o token e a hora do login
                const decoded = jwt.decode(output?.data?.token);
                const jsonDecoded = JSON.parse(decoded.sub)
                localStorage.setItem('token', output.data.token)
                localStorage.setItem('user_id', jsonDecoded.user_id)
                localStorage.setItem('company_id', jsonDecoded.company_id)
                localStorage.setItem('startSecion', new Date().toISOString())
                // Redirecionar para a página principal
                router.push('/')
            }
        } catch (error) {
            console.error('Erro no handleSubmit:', error)
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
                <button type="submit">Login</button>
            </form>
        </div>
    )
}
