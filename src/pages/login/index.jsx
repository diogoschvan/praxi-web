import { useState } from 'react'
import { useRouter } from 'next/router'
import jwt from 'jsonwebtoken'
import classNames from 'classnames'
import Link from 'next/link'

import style from '@/styles/login/Login.module.css'
import { login } from '@/pages/api/login'
import { getUserPermissions } from '@/pages/api/Register/user'
import { getPermissionsGroup } from '@/pages/api/Settings/group'
import { listPermissions } from '@/pages/api/Core/core'
import AlertMessage from '@/components/utilities/AlertMessage'
import BrandLogo from '@/assets/icons/logos/BrandLogo'

export default function LoginForm() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [alert, setAlert] = useState({ message: '', type: '' })
    const [loading, setLoading] = useState(false)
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
                ? Object.values(permissionsResponse.data)
                      .flat()
                      .map((p) => p.name)
                : []

            localStorage.setItem('user_permissions', JSON.stringify(permissionNames))
        } catch (error) {
            console.error('Erro ao buscar permissões:', error)
        }
    }

    const determineRedirectRoute = (jsonDecoded) => {
        const { end_trial, subscription_status, user_id } = jsonDecoded

        if (!end_trial && !subscription_status && user_id !== 1) {
            return '/assinatura'
        }

        if (end_trial && new Date() > new Date(end_trial)) {
            return '/planos'
        }

        if (subscription_status === 'canceled') {
            return '/planos?status=canceled'
        }

        return '/agenda'
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setLoading(true)
        try {
            const output = await login({ username, password })

            // Verifica se existe algum erro no output
            if (output.type === 'error') {
                setAlert({ message: output.mensagem, type: 'error' })
                return
            }

            if (output.data?.token) {
                const decoded = jwt.decode(output.data.token)
                const jsonDecoded = JSON.parse(decoded.sub)

                localStorage.setItem('token', output.data.token)
                localStorage.setItem('user_id', jsonDecoded.user_id)
                localStorage.setItem('company_id', jsonDecoded.company_id)
                localStorage.setItem('startSecion', new Date().toISOString())
                localStorage.setItem('subscription_id', jsonDecoded.subscription_id)
                localStorage.setItem('subscription_status', jsonDecoded.subscription_status)

                await fetchUserPermissions(jsonDecoded.user_id, jsonDecoded.group_id)

                if (jsonDecoded.end_trial) {
                    localStorage.setItem('end_trial', jsonDecoded.end_trial)
                }

                const redirectRoute = determineRedirectRoute(jsonDecoded)
                if (redirectRoute) {
                    router.push(redirectRoute)
                }
            }
        } catch (error) {
            // Verifica se o erro possui uma mensagem vinda do backend
            const errorMessage = error.response?.data?.mensagem || 'Ocorreu um erro inesperado.'
            setAlert({ message: errorMessage, type: 'error' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={style.loginContainer}>
            <div className={style.imageContainer}>
                <img className={style.loginImage} src="/images/openart-image.jpg" />
            </div>
            <div className={style.formContainer}>
                <div className={style.contentContainer}>
                    <div className={style.logoContainer}>
                        <BrandLogo className={style.brand} title="Logo Marca" />
                    </div>
                    <div className={style.formContent}>
                        <h1 className={style.formTitle}>Entre na sua conta</h1>
                        <form onSubmit={handleSubmit} className={style.loginForm}>
                            <div className={style.inputGroup}>
                                <span className={classNames('textSemiBold', style.inputLabel)}>Usuário</span>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Username"
                                    className={style.inputField}
                                    required
                                />
                            </div>
                            <div className={style.inputGroup}>
                                <span className={classNames('textSemiBold', style.inputLabel)}>Senha</span>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Password"
                                    className={style.inputField}
                                    required
                                />
                            </div>
                            {/* <div className={style.forgotPassword}>
                                <Link href="forgot">Esqueci minha senha</Link>
                            </div> */}
                            <div className={style.submitContainer}>
                                <button type="submit" className={style.submitButton} disabled={loading}>
                                    {loading ? <div className={style.loader}></div> : 'Entrar'}
                                </button>
                                <span className={classNames('text', style.signupPrompt)}>
                                    Ainda não possui uma conta?{' '}
                                    <Link className={classNames('textSemiBold', style.link)} href="/signup">
                                        Criar conta
                                    </Link>
                                </span>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {alert.message && <AlertMessage message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: '' })} />}
        </div>
    )
}
