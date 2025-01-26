import '../styles/globals.css'
import '@/styles/utilities.css'

import Navbar from '@/layout/Navbar'
import Sidebar from '@/layout/Sidebar'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import jwt from 'jsonwebtoken'
import useWindowSize from '@/hooks/UseWindowSize'

export default function MyApp({ Component, pageProps }) {
    const [isSidebarFull, setIsSidebarFull] = useState(false)
    const [isSidebarVisible, setIsSidebarVisible] = useState(true)
    const [loading, setLoading] = useState(true)
    const size = useWindowSize()
    const router = useRouter()

    const validateToken = () => {
        const token = localStorage.getItem('token')
        const startSecion = localStorage.getItem('startSecion')

        if (token && startSecion) {
            const decoded = jwt.decode(token)
            const currentTime = Math.floor(Date.now() / 1000)
            const tokenExpiration = decoded.exp

            if (currentTime < tokenExpiration) {
                // Token válido, permanece no sistema
                if (router.pathname === '/login') {
                    router.push('/') // Redireciona para a página inicial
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
            if (router.pathname !== '/login') {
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
        if (size.width && size.width < 768) {
            setIsSidebarVisible(false)
        } else {
            setIsSidebarVisible(true)
        }
    }, [size.width])

    useEffect(() => {
        if (router.pathname === '/login') {
            setLoading(false)
        }
    }, [router.pathname])

    const isLoginRoute = router.pathname === '/login'

    if (loading) {
        return <div>Loading...</div>
    }

    return (
        <>
            {!isLoginRoute && <Navbar toggleSidebar={toggleSidebar} />}
            <div style={{ display: 'flex', position: 'relative' }}>
                {!isLoginRoute && isSidebarVisible && <Sidebar isSidebarFull={isSidebarFull} toggleSidebar={toggleSidebar}/>}
                <div
                    className="flexCenter naoSelecionavel"
                    style={{
                        overflowY: 'auto',
                        height: 'calc(100vh - 63px)',
                        marginLeft: '62px',
                        flexGrow: 1
                    }}
                >
                    <Component {...pageProps} />
                </div>
            </div>
        </>
    )
}