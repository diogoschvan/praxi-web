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
            <div style={{ display: 'flex', position: 'relative' }}>
                {isSidebarVisible && <Sidebar isSidebarFull={isSidebarFull} />}
                <div
                    className="flexCenter"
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
