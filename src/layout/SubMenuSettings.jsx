import style from '@/styles/layout/sidebar/Sidebar.module.css'
import classNames from 'classnames'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function SubMenuSettings({ isClosing }) {
    const router = useRouter()
    const { pathname } = router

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
                <Link
                    href="/configuracoes/grupos"
                    className={classNames(style.containerOptionSubMenu, {
                        hoverBgCursorFill: pathname != '/configuracoes/grupos',
                        active: pathname === '/configuracoes/grupos'
                    })}
                >
                    <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Grupos de Permissões</span>
                </Link>
                <Link
                    href="/configuracoes/horario-de-trabalho"
                    className={classNames(style.containerOptionSubMenu, {
                        hoverBgCursorFill: pathname != '/configuracoes/horario-de-trabalho',
                        active: pathname === '/configuracoes/horario-de-trabalho'
                    })}
                >
                    <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Horario de trabalho</span>
                </Link>
            </div>
        </div>
    )
}
