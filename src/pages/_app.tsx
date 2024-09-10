import '../styles/globals.css'
import '@/styles/utilities.css'

import Navbar from '@/layout/Navbar'
import Sidebar from '@/layout/Sidebar'

import { AppProps } from 'next/app'
import { useState, useEffect } from 'react'
import useWindowSize from '@/hooks/UseWindowSize'

export default function MyApp({ Component, pageProps }: AppProps) {
    const [isSidebarFull, setIsSidebarFull] = useState(false)
    const [isSidebarVisible, setIsSidebarVisible] = useState(true)
    const size = useWindowSize()
 
    const toggleSidebar = () => {
        setIsSidebarFull(!isSidebarFull)
    }

    useEffect(() => {
        if (size.width && size.width < 768) {
            setIsSidebarVisible(false)
        } else {
            setIsSidebarVisible(true)
        }
    }, [size.width])

    return (
        <>
            <Navbar toggleSidebar={toggleSidebar} />
            <div style={{ display: 'flex' }}>
                {isSidebarVisible && <Sidebar isSidebarFull={isSidebarFull} />}
                <div style={{ overflowY: 'auto', maxHeight: '100vh', flexGrow: 1 }}>
                    <Component {...pageProps} />
                </div>
            </div>
        </>
    )
}
