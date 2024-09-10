import style from '@/styles/layout/sidebar/Sidebar.module.css'

import classNames from 'classnames'

import HomeIcon from '@/assets/icons/HomeIcon'
import CalendarIcon from '@/assets/icons/CalendarIcon'
import PackageIcon from '@/assets/icons/PackageIcon'
import UsersIcon from '@/assets/icons/UsersIcon'
import ConfigIcon from '@/assets/icons/ConfigIcon'

export default function Sidebar({ isSidebarFull }) {
    return (
        <div className={isSidebarFull ? style.full : style.collapsed}>
            <div className="marginTop10">
                <div className={classNames(style.containerOption, 'active')}>
                    <span className="containerIcon">
                        <HomeIcon title="Home icon" className="icon colorIconGrayLight" />
                    </span>
                    <span className={classNames(style.iconText, 'text')}>Home</span>
                </div>
                <div className={classNames(style.containerOption, 'hoverBgCursorStroke')}>
                    <span className="containerIcon">
                        <CalendarIcon title="Calendar icon" className="icon strokeIconGrayLight" />
                    </span>
                    <span className={classNames(style.iconText, 'text')}>Agenda</span>
                </div>
                <div className={classNames(style.containerOption, 'hoverBgCursorStroke')}>
                    <span className="containerIcon">
                        <PackageIcon title="Package icon" className="icon strokeIconGrayLight" />
                    </span>
                    <span className={classNames(style.iconText, 'text')}>Estoque</span>
                </div>
                <div className={classNames(style.containerOption, 'hoverBgCursorStroke')}>
                    <span className="containerIcon">
                        <UsersIcon title="Users icon" className="icon strokeIconGrayLight" />
                    </span>
                    <span className={classNames(style.iconText, 'text')}>Cadastro</span>
                </div>
            </div>
            <div className="marginBottom30">
                <div className={classNames(style.containerOption, 'hoverBgCursorFill')}>
                    <span className="containerIcon">
                        <ConfigIcon title="Config icon" className="icon colorIconGrayLight" />
                    </span>
                    <span className={classNames(style.iconText, 'text')}>Configurações</span>
                </div>
            </div>
        </div>
    )
}
