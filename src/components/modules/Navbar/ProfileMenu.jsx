import style from '@/styles/layout/navbar/ProfileMenu.module.css'
import { useRef, useEffect } from 'react';

import Link from 'next/link'
import ProfileIcon from '@/assets/icons/ProfileIcon'
import LockIcon from '@/assets/icons/LockIcon'
import LogoutIcon from '@/assets/icons/LogoutIcon'
import classNames from 'classnames'

export default function ProfileMenu({ isProfileMenuVisible, name, pathImage, onClose }) {
    const permissions = JSON.parse(localStorage.getItem('user_permissions')) || []
    const menuRef = useRef(null);

    const canAccessProfile = permissions.includes('system.user.show')
    const handleExit = () => {
        localStorage.clear()
        window.location.reload()
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target) && isProfileMenuVisible) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isProfileMenuVisible, onClose]);

    return (
        <div
            ref={menuRef}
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

            {canAccessProfile ? (
                <Link href="/perfil" className={classNames(style.menuProfileOption, 'hoverBgCursorFill')} onClick={onClose}>
                    <span className="containerIcon">
                        <ProfileIcon className="icon colorIconDefault" />
                    </span>
                    <span className="textSemiBold">Perfil</span>
                </Link>
            ) : (
                <div
                    className={classNames(style.menuProfileOption, style.disabled)}
                    title={!canAccessProfile ? 'Você não tem acesso para visualizar o perfil' : ''}
                >
                    <span className="containerIcon">
                        <ProfileIcon className="icon colorIconDefault" />
                    </span>
                    <span className="textSemiBold">Perfil</span>
                </div>
            )}

            {/* <div className={classNames(style.menuProfileOption, 'hoverBgCursorStroke')}>
                <span className="containerIcon">
                    <LockIcon className="icon colorIconDefaultStroke" />
                </span>
                <span className="textSemiBold">Redefinir Senha</span>
            </div> */}
            <div className={classNames(style.menuProfileOption, 'hoverBgCursorStroke')} onClick={handleExit}>
                <span className="containerIcon">
                    <LogoutIcon className="icon colorIconDefault" />
                </span>
                <span className="textSemiBold">Sair</span>
            </div>
        </div>
    )
}
