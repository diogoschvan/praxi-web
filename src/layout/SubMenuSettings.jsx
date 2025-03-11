import style from '@/styles/layout/sidebar/Sidebar.module.css'
import classNames from 'classnames'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function SubMenuSettings({ isClosing }) {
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
                    <span className={style.subMenuTitle}>Configurações</span>
                </div>
                {permissions.includes('system.group.list') && (
                    <Link
                        href="/configuracoes/grupos"
                        className={classNames(style.containerOptionSubMenu, {
                            hoverBgCursorFill: pathname != '/configuracoes/grupos',
                            active: pathname === '/configuracoes/grupos'
                        })}
                    >
                        <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Grupos de Permissões</span>
                    </Link>
                )}
                {permissions.includes('scheduling.scheduleSettings.list') && (
                    <Link
                        href="/configuracoes/horario-de-trabalho"
                        className={classNames(style.containerOptionSubMenu, {
                            hoverBgCursorFill: pathname != '/configuracoes/horario-de-trabalho',
                            active: pathname === '/configuracoes/horario-de-trabalho'
                        })}
                    >
                        <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Horario de trabalho</span>
                    </Link>
                )}
                <Link
                    href="/configuracoes/assinatura"
                    className={classNames(style.containerOptionSubMenu, {
                        hoverBgCursorFill: pathname != '/configuracoes/assinatura',
                        active: pathname === '/configuracoes/assinatura'
                    })}
                >
                    <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Assinatura</span>
                </Link>
            </div>
        </div>
    )
}
