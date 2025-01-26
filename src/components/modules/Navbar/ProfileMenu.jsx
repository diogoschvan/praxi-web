import classNames from 'classnames'

import style from '@/styles/layout/navbar/ProfileMenu.module.css'

import Link from 'next/link'
import ProfileIcon from '@/assets/icons/ProfileIcon'
import PreferencesIcon from '@/assets/icons/PreferencesIcon'
import LockIcon from '@/assets/icons/LockIcon'
import LogoutIcon from '@/assets/icons/LogoutIcon'

export default function ProfileMenu({ isProfileMenuVisible, name, pathImage }) {
    const handleExit = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('startSecion')
        localStorage.removeItem('company_id')
        localStorage.removeItem('user_id')
        window.location.href = '/login'
    }

    return (
        <div
            className={classNames(style.menuProfileContainer, {
                [style.hidden]: !isProfileMenuVisible
            })}
        >
            <div className={style.menuProfile}>
                <span className={style.profile}>
                    <img title="Usuario" src={process.env.NEXT_PUBLIC_API_URL + '/' + pathImage} alt="Usuário" />
                </span>
                <span className="textBoldTitle">{name}</span>
            </div>
            <span className={classNames(style.separator, 'marginTop10', 'marginBottom5')}></span>
            <Link href="/perfil" className={classNames(style.menuProfileOption, 'hoverBgCursorFill')}>
                <span className="containerIcon">
                    <ProfileIcon className="icon colorIconDefault" />
                </span>
                <span className="textSemiBold">Perfil</span>
            </Link>
            {/* <div className={classNames(style.menuProfileOption, 'hoverBgCursorFill')}>
                <span className="containerIcon">
                    <PreferencesIcon className="ico5 colorIconDefault" />
                </span>
                <span className="textSemiBold">Preferencia</span>
            </div> */}
            <div className={classNames(style.menuProfileOption, 'hoverBgCursorStroke')}>
                <span className="containerIcon">
                    <LockIcon className="icon colorIconDefaultStroke" />
                </span>
                <span className="textSemiBold">Redefinir Senha</span>
            </div>
            <span className={classNames(style.separator, 'marginTop10', 'marginBottom5')}></span>
            <div className={classNames(style.menuProfileOption, 'hoverBgCursorFill')}>
                <span className="containerIcon">
                    <LogoutIcon className="icon colorIconDefault" />
                </span>
                <span onClick={handleExit} className="textSemiBold">
                    Sair
                </span>
            </div>
        </div>
    )
}
