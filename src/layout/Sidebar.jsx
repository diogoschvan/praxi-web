import { useRouter } from 'next/router'
import { useState, useEffect, useRef } from 'react'

import style from '@/styles/layout/sidebar/Sidebar.module.css'
import classNames from 'classnames'

import HomeIcon from '@/assets/icons/HomeIcon'
import CalendarIcon from '@/assets/icons/CalendarIcon'
import PackageIcon from '@/assets/icons/PackageIcon'
import UsersIcon from '@/assets/icons/UsersIcon'
import ConfigIcon from '@/assets/icons/ConfigIcon'
import Link from 'next/link'
import SubMenuStock from './SubMenuStock'
import SubMenuRegister from './SubMenuRegister'
import SubMenuSettings from './SubMenuSettings'

export default function Sidebar({ isSidebarFull }) {
    const router = useRouter()
    const { pathname } = router
    const [subMenuVisibility, setSubmenuVisibility] = useState({
        stock: false,
        register: false,
        settings: false
    })
    const [permissions, setPermissions] = useState(null)
    const [loading, setLoading] = useState(true)
    const sidebarRef = useRef(null)

    const handleClickOutside = (event) => {
        if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
            setSubmenuVisibility({
                stock: false,
                register: false,
                settings: false
            })
        }
    }

    const handleSubmenuVisibility = (submenu) => {
        setSubmenuVisibility({
            stock: submenu === 'stock' ? !subMenuVisibility.stock : false,
            register: submenu === 'register' ? !subMenuVisibility.register : false,
            settings: submenu === 'settings' ? !subMenuVisibility.settings : false
        })
    }

    useEffect(() => {
        setSubmenuVisibility({
            stock: false,
            register: false,
            settings: false
        })
    }, [pathname])

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    useEffect(() => {
        const fetchPermissions = async () => {
            const userPermissions = (await JSON.parse(localStorage.getItem('user_permissions'))) || []
            setPermissions(userPermissions)
            setLoading(false)
        }
        fetchPermissions()
    }, [])

    if (loading) {
        return <div>Loading...</div>
    }

    return (
        <>
            <div ref={sidebarRef} className={classNames(isSidebarFull ? style.full : style.collapsed, 'naoSelecionavel')}>
                <div className="marginTop10">
                    {/* <Link
                        href="/"
                        className={classNames(style.containerOption, {
                            hoverBgCursorPinkFill: pathname != '/',
                            active: pathname === '/'
                        })}
                    >
                        <span className="containerIcon">
                            <HomeIcon title="Home icon" className="icon colorIconGrayLight" />
                        </span>
                        <span className={classNames(style.iconText, 'textSemiBold')}>Home</span>
                    </Link> */}
                    {permissions.includes('scheduling.event.list') && (
                        <Link
                            href="/agenda"
                            className={classNames(style.containerOption, {
                                hoverBgCursorStroke: pathname != '/agenda',
                                activeStroke: pathname === '/agenda'
                            })}
                        >
                            <span className="containerIcon">
                                <CalendarIcon title="Calendar icon" className="icon strokeIconGrayLight" />
                            </span>
                            <span className={classNames(style.iconText, 'textSemiBold')}>Agenda</span>
                        </Link>
                    )}
                    {/* {(permissions.includes('stock.product.list') ||
                        permissions.includes('stock.category.list') ||
                        permissions.includes('stock.supplier.list')) && (
                        <div
                            className={classNames(style.containerOption, {
                                hoverBgCursorStroke:
                                    pathname !== '/estoque' && pathname !== '/estoque/categorias' && pathname !== '/estoque/fornecedores',
                                activeStroke: pathname === '/estoque' || pathname === '/estoque/categorias' || pathname === '/estoque/fornecedores'
                            })}
                            onClick={() => handleSubmenuVisibility('stock')}
                        >
                            <span className="containerIcon">
                                <PackageIcon title="Package icon" className="icon strokeIconGrayLight" />
                            </span>
                            <span className={classNames(style.iconText, 'textSemiBold')}>Estoque</span>
                        </div>
                    )} */}
                    {(permissions.includes('system.user.list') ||
                        permissions.includes('scheduling.client.list') ||
                        permissions.includes('scheduling.eventProcedure.list')) && (
                        <div
                            href="/cadastro"
                            className={classNames(style.containerOption, {
                                hoverBgCursorStroke:
                                    pathname !== '/cadastro/usuarios' && pathname !== '/cadastro/clientes' && pathname !== '/cadastro/procedimentos',
                                activeStroke:
                                    pathname === '/cadastro/usuarios' || pathname === '/cadastro/clientes' || pathname === '/cadastro/procedimentos'
                            })}
                            onClick={() => handleSubmenuVisibility('register')}
                        >
                            <span className="containerIcon">
                                <UsersIcon title="Users icon" className="icon strokeIconGrayLight" />
                            </span>
                            <span className={classNames(style.iconText, 'textSemiBold')}>Cadastro</span>
                        </div>
                    )}
                </div>

                {(permissions.includes('system.group.list') || permissions.includes('scheduling.scheduleSettings.list')) && (
                    <div className="marginBottom30">
                        <div
                            className={classNames(style.containerOption, {
                                hoverBgCursorFill:
                                    pathname !== '/configuracoes/grupos' &&
                                    pathname !== '/configuracoes/horario-de-trabalho' &&
                                    pathname !== '/configuracoes/procedimentos' &&
                                    pathname !== '/configuracoes/assinatura',
                                active:
                                    pathname === '/configuracoes/grupos' ||
                                    pathname === '/configuracoes/horario-de-trabalho' ||
                                    pathname === '/configuracoes/procedimentos' ||
                                    pathname === '/configuracoes/assinatura'
                            })}
                            onClick={() => handleSubmenuVisibility('settings')}
                        >
                            <span className="containerIcon">
                                <ConfigIcon title="Config icon" className="icon colorIconGrayLight" />
                            </span>
                            <span className={classNames(style.iconText, 'textSemiBold')}>Configurações</span>
                        </div>
                    </div>
                )}
            </div>
            <SubMenuStock isClosing={subMenuVisibility.stock} />
            <SubMenuRegister isClosing={subMenuVisibility.register} />
            <SubMenuSettings isClosing={subMenuVisibility.settings} />
        </>
    )
}
