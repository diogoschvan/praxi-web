import classNames from 'classnames'

import style from '@/styles/layout/navbar/ProfileMenu.module.css'

import ProfileIcon from '@/assets/icons/ProfileIcon'
import PreferencesIcon from '@/assets/icons/PreferencesIcon'
import LockIcon from '@/assets/icons/LockIcon'
import LogoutIcon from '@/assets/icons/LogoutIcon'

export default function ProfileMenu({ isProfileMenuVisible }) {
    return (
        <div
            className={classNames(style.menuProfileContainer, {
                [style.hidden]: !isProfileMenuVisible
            })}
        >
            <div className={style.menuProfile}>
                <span className={style.profile}>
                    <img title="Usuario" src="/profile/usuario.png" alt="Usuário" />
                </span>
                <span className="textBoldTitle">Praxi Work</span>
            </div>
            <span className={classNames(style.separator, 'marginTop10', 'marginBottom5')}></span>
            <div className={classNames(style.menuProfileOption, 'hoverBgCursorFill')}>
                <span className="containerIcon">
                    <ProfileIcon className="icon colorIconDefault" />
                </span>
                <span className="textSemiBold">Perfil</span>
            </div>
            <div className={classNames(style.menuProfileOption, 'hoverBgCursorFill')}>
                <span className="containerIcon">
                    <PreferencesIcon className="ico5 colorIconDefault" />
                </span>
                <span className="textSemiBold">Preferencia</span>
            </div>
            <div className={classNames(style.menuProfileOption, 'hoverBgCursorStroke')}>
                <span className="containerIcon">
                    <LockIcon className="icon colorIconDefaultStroke" />
                </span>
                <span className="textSemiBold">Segurança</span>
            </div>
            <span className={classNames(style.separator, 'marginTop10', 'marginBottom5')}></span>
            <div className={classNames(style.menuProfileOption, 'hoverBgCursorFill')}>
                <span className="containerIcon">
                    <LogoutIcon className="icon colorIconDefault" />
                </span>
                <span className="textSemiBold">Sair</span>
            </div>
        </div>
    )
}
