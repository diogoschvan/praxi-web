import style from '@/styles/layout/sidebar/Sidebar.module.css'
import classNames from 'classnames'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function SubMenuStock({ isClosing }) {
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
                    <span className={style.subMenuTitle}>Estoque</span>
                </div>
                <Link
                    href="/estoque"
                    className={classNames(style.containerOptionSubMenu, {
                        hoverBgCursorFill: pathname != '/estoque',
                        active: pathname === '/estoque'
                    })}
                >
                    <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Controle de estoque</span>
                </Link>
                <Link
                    href="/estoque/categorias"
                    className={classNames(style.containerOptionSubMenu, {
                        hoverBgCursorFill: pathname != '/estoque/categorias',
                        active: pathname === '/estoque/categorias'
                    })}
                >
                    <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Cadastro de categorias</span>
                </Link>
                <Link
                    href="/estoque/fornecedores"
                    className={classNames(style.containerOptionSubMenu, {
                        hoverBgCursorFill: pathname != '/estoque/fornecedores',
                        active: pathname === '/estoque/fornecedores'
                    })}
                >
                    <span className={classNames(style.iconTextSubMenu, 'textSemiBold')}>Cadastro de fornecedores</span>
                </Link>
            </div>
        </div>
    )
}
