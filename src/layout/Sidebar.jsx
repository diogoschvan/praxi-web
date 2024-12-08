import style from '@/styles/layout/sidebar/Sidebar.module.css'
import classNames from 'classnames'
import HomeIcon from '@/assets/icons/HomeIcon'
import CalendarIcon from '@/assets/icons/CalendarIcon'
import PackageIcon from '@/assets/icons/PackageIcon'
import UsersIcon from '@/assets/icons/UsersIcon'
import ConfigIcon from '@/assets/icons/ConfigIcon'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Sidebar({ isSidebarFull }) {
    const router = useRouter()
    const { pathname } = router

    return (
        <div className={isSidebarFull ? style.full : style.collapsed}>
            <div className="marginTop10">
                <Link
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
                </Link>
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
                <Link
                    href="/estoque"
                    className={classNames(style.containerOption, {
                        hoverBgCursorStroke: pathname != '/estoque',
                        activeStroke: pathname === '/estoque'
                    })}
                >
                    <span className="containerIcon">
                        <PackageIcon title="Package icon" className="icon strokeIconGrayLight" />
                    </span>
                    <span className={classNames(style.iconText, 'textSemiBold')}>Estoque</span>
                </Link>
                <Link
                    href="/cadastro"
                    className={classNames(style.containerOption, {
                        hoverBgCursorStroke: pathname != '/cadastro',
                        active: pathname === '/cadastro'
                    })}
                >
                    <span className="containerIcon">
                        <UsersIcon title="Users icon" className="icon strokeIconGrayLight" />
                    </span>
                    <span className={classNames(style.iconText, 'textSemiBold')}>Cadastro</span>
                </Link>
            </div>
            <div className="marginBottom30">
                <Link
                    href="/configuracoes"
                    className={classNames(style.containerOption, {
                        hoverBgCursorFill: pathname != '/configuracoes',
                        active: pathname === '/configuracoes'
                    })}
                >
                    <span className="containerIcon">
                        <ConfigIcon title="Config icon" className="icon colorIconGrayLight" />
                    </span>
                    <span className={classNames(style.iconText, 'textSemiBold')}>Configurações</span>
                </Link>
            </div>
        </div>
    )
}
