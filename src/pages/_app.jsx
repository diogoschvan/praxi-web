import '../styles/globals.css'
import '@/styles/utilities.css'
import classNames from 'classnames'

import Navbar from '@/layout/Navbar'
import Sidebar from '@/layout/Sidebar'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import jwt from 'jsonwebtoken'
import Loader from '@/components/Loader'

export default function MyApp({ Component, pageProps }) {
    const [isSidebarFull, setIsSidebarFull] = useState(false)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    const validateToken = () => {
        const token = localStorage.getItem('token')
        const startSecion = localStorage.getItem('startSecion')

        if (token && startSecion) {
            const decoded = jwt.decode(token)
            const currentTime = Math.floor(Date.now() / 1000)
            const tokenExpiration = decoded.exp

            if (currentTime < tokenExpiration) {
                const jsonDecoded = JSON.parse(decoded.sub)
                
                if (new Date() > new Date(jsonDecoded.end_trial)) {
                    router.push('/planos')
                }

                // Token válido, permanece no sistema
                if (router.pathname === '/login' && router.pathname !== '/signup') {
                    router.push('/agenda') // Redireciona para a página inicial
                }
                setLoading(false)
            } else {
                // Token expirou, redireciona para o login
                localStorage.removeItem('token')
                localStorage.removeItem('startSecion')
                router.push('/login')
            }
        } else {
            // Sem token, redireciona para o login
            if (router.pathname !== '/login' && router.pathname !== '/signup') {
                router.push('/login')
            }
        }
    }

    const toggleSidebar = (state) => {
        if (typeof state === 'boolean') {
            setIsSidebarFull(state)
        } else {
            setIsSidebarFull(!isSidebarFull)
        }
    }

    useEffect(() => {
        validateToken()
    }, [])

    useEffect(() => {
        if (router.pathname === '/login' || router.pathname === '/signup') {
            setLoading(false)
        }
    }, [router.pathname])

    const isAuthRoute = router.pathname === '/login' || router.pathname === '/signup'

    if (loading) {
        return <Loader />
    }

    return (
        <>
            {!isAuthRoute && <Navbar toggleSidebar={toggleSidebar} />}
            <div style={{ display: 'flex', position: 'relative' }}>
                {!isAuthRoute && <Sidebar isSidebarFull={isSidebarFull} toggleSidebar={toggleSidebar} />}
                <div className={classNames('flexCenter', 'naoSelecionavel', { flexAuto: isAuthRoute, app: !isAuthRoute })}>
                    <Component {...pageProps} />
                </div>
            </div>
        </>
    )
}
