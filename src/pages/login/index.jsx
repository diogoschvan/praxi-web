import { useState } from 'react'
import { useRouter } from 'next/router'
import jwt from 'jsonwebtoken'

import { login } from '@/pages/api/login'
import { getUserPermissions } from '@/pages/api/Register/user'
import { getPermissionsGroup } from '@/pages/api/Settings/group'
import { listPermissions } from '@/pages/api/Core/core'

export default function LoginForm() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()

    const fetchUserPermissions = async (userId, groupId) => {
        try {
            const [userPermissions, groupPermissions] = await Promise.all([
                getUserPermissions(userId),
                groupId ? getPermissionsGroup(groupId) : Promise.resolve({ data: [] })
            ])

            const individualPermissions = userPermissions.data || []
            const groupPermissionsData = groupPermissions.data || []
            const combinedPermissions = [...new Set([...individualPermissions, ...groupPermissionsData])]

            const permissionsResponse = await listPermissions({ permission_ids: combinedPermissions })
            const permissionNames = permissionsResponse.data
                ? Object.values(permissionsResponse.data).flat().map(p => p.name)
                : []

            localStorage.setItem('user_permissions', JSON.stringify(permissionNames))
        } catch (error) {
            console.error('Erro ao buscar permissões:', error)
        }
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        try {
            const output = await login({ username, password })
            if (output?.data?.token) {
                // Decodifica o token para pegar user_id e group_id
                const decoded = jwt.decode(output?.data?.token)
                const jsonDecoded = JSON.parse(decoded.sub)

                // Salva os dados principais no localStorage
                localStorage.setItem('token', output.data.token)
                localStorage.setItem('user_id', jsonDecoded.user_id)
                localStorage.setItem('company_id', jsonDecoded.company_id)
                localStorage.setItem('startSecion', new Date().toISOString())

                // ⚡ Busca permissões e depois redireciona
                await fetchUserPermissions(jsonDecoded.user_id, jsonDecoded.group_id)

                router.push('/agenda')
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
