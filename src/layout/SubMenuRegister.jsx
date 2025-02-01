import style from '@/styles/layout/sidebar/Sidebar.module.css'
import classNames from 'classnames'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function SubMenuRegister({ isClosing }) {
    const router = useRouter()
    const { pathname } = router
    const permissions = JSON.parse(localStorage.getItem('user_permissions')) || []

    return (
        <div
            className={classNames(style.subMenu, 'naoSelecionavel', {
                [style.subMenuOpen]: isClosing,
                [style.subMenuCollapsed]: !isClosing
            })}
        >
            <div className={style.containerSubMenu}>
                <div className={style.containerTitleSubMenu}>
                    <span className={style.subMenuTitle}>Cadastro</span>
                </div>
                {permissions.includes('system.user.list') && (
                    <Link
                        href="/cadastro/usuarios"
                        className={classNames(style.containerOptionSubMenu, {
                            hoverBgCursorFill: pathname != '/cadastro/usuarios',
                            active: pathname === '/cadastro/usuarios'
                        })}
                    >
                        <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Usuarios</span>
                    </Link>
                )}
                {permissions.includes('scheduling.client.list') && (
                    <Link
                        href="/cadastro/clientes"
                        className={classNames(style.containerOptionSubMenu, {
                            hoverBgCursorFill: pathname != '/cadastro/clientes',
                            active: pathname === '/cadastro/clientes'
                        })}
                    >
                        <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Clientes</span>
                    </Link>
                )}
                {permissions.includes('scheduling.eventProcedure.list') && (
                    <Link
                        href="/cadastro/procedimentos"
                        className={classNames(style.containerOptionSubMenu, {
                            hoverBgCursorFill: pathname != '/cadastro/procedimentos',
                            active: pathname === '/cadastro/procedimentos'
                        })}
                    >
                        <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Procedimentos</span>
                    </Link>
                )}
            </div>
        </div>
    )
}
