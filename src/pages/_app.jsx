import '../styles/globals.css'
import '@/styles/utilities.css'
import classNames from 'classnames'

import Navbar from '@/layout/Navbar'
import Sidebar from '@/layout/Sidebar'
import Loader from '@/components/Loader'

import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import jwt from 'jsonwebtoken'

export default function MyApp({ Component, pageProps }) {
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [isSidebarFull, setIsSidebarFull] = useState(false)

    const toggleSidebar = (state) => {
        if (typeof state === 'boolean') {
            setIsSidebarFull(state)
        } else {
            setIsSidebarFull(!isSidebarFull)
        }
    }

    const determineRedirectRoute = () => {
        const end_trial = localStorage.getItem('end_trial')
        const subscription_status = localStorage.getItem('subscription_status')
        const user_id = localStorage.getItem('user_id')

        if (!end_trial && !subscription_status && user_id !== '1') {
            return '/assinatura'
        }

        if (end_trial && new Date() > new Date(end_trial)) {
            return '/planos'
        }

        if (subscription_status === 'canceled') {
            return '/planos?status=canceled'
        }

        return null
    }

    const validateToken = () => {
        const token = localStorage.getItem('token')
        const startSecion = localStorage.getItem('startSecion')

        if (token && startSecion) {
            const decoded = jwt.decode(token)
            if (!decoded) {
                localStorage.removeItem('token')
                localStorage.removeItem('startSecion')
                return '/login'
            }

            const currentTime = Math.floor(Date.now() / 1000)
            const tokenExpiration = decoded.exp

            if (currentTime < tokenExpiration) {
                const redirectRoute = determineRedirectRoute()
                if (redirectRoute && router.pathname !== '/assinatura') {
                    return redirectRoute
                } else if (router.pathname === '/login' || router.pathname === '/signup' || router.pathname === '/') {
                    return '/agenda'
                }
                return null
            } else {
                localStorage.removeItem('token')
                localStorage.removeItem('startSecion')
                return '/login'
            }
        } else {
            if (router.pathname !== '/login' && router.pathname !== '/signup' && router.pathname !== '/assinatura') {
                return '/login'
            }
            return null
        }
    }

    useEffect(() => {
        if (typeof window === 'undefined') return

        const redirect = validateToken()
        // Se houver redirecionamento e não estiver na rota de destino, substitui a rota
        if (redirect && router.pathname !== redirect) {
            router.replace(redirect).then(() => setLoading(false))
        } else {
            setLoading(false)
        }
    }, [router.pathname])

    if (loading) {
        return <Loader />
    }

    const isPublicRoute = router.pathname === '/login' || router.pathname === '/signup' || router.pathname === '/assinatura'

    return (
        <>
            {!isPublicRoute && <Navbar toggleSidebar={toggleSidebar} />}
            <div style={{ display: 'flex', position: 'relative' }}>
                {!isPublicRoute && <Sidebar isSidebarFull={isSidebarFull} toggleSidebar={toggleSidebar} />}
                <div
                    className={classNames('flexCenter', 'naoSelecionavel', {
                        flexAuto: isPublicRoute,
                        app: !isPublicRoute
                    })}
                >
                    <Component {...pageProps} />
                </div>
            </div>
        </>
    )
}
