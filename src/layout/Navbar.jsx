import React, { useState } from 'react'
import classNames from 'classnames'

import style from '@/styles/layout/navbar/Navbar.module.css'

import ProfileMenu from '@/components/modules/Navbar/ProfileMenu'
import NotificationsList from '@/components/modules/Navbar/NotificationsList'

import MenuIcon from '@/assets/icons/MenuIcon'
import CloseIcon from '@/assets/icons/CloseIcon'
import BrandLogo from '@/assets/icons/logos/BrandLogo'
import HelpIcon from '@/assets/icons/HelpIcon'
import NotificationIcon from '@/assets/icons/NotificationIcon'

export default function Navbar({ toggleSidebar }) {
    const [isMenuVisible, setisMenuVisible] = useState(false)
    const [isProfileMenuVisible, setisProfileMenuVisible] = useState(false)
    const [isNotificationsListVisible, setIsNotificationsListVisible] = useState(false)

    const handleMenuIconClick = () => {
        setisMenuVisible(!isMenuVisible)
        toggleSidebar()
    }

    const handleProfileClick = () => {
        setisProfileMenuVisible(!isProfileMenuVisible)
    }

    const handleNotificationClick = () => {
        setIsNotificationsListVisible(!isNotificationsListVisible)
    }

    return (
        <div className={classNames(style.navbar, 'naoSelecionavel')}>
            <div className="marginLeft10 flexCenterGap10">
                <span onClick={handleMenuIconClick} className="containerIcon hoverBgCursorOnly">
                    {isMenuVisible ? (
                        <CloseIcon
                            title="Close Icon"
                            className="icon colorIconDefault iconAnimation"
                        />
                    ) : (
                        <MenuIcon
                            title="Menu Icon"
                            className="icon colorIconDefault iconAnimation"
                        />
                    )}
                </span>
                <BrandLogo title="Logo Marca" />
            </div>

            <div className="flexCenter">
                <div title='Central de ajuda' className={classNames(style.containerHelpCenter, 'hoverBgCursorOnly')}>
                    <HelpIcon
                        className="icon marginRight5 colorIconDefault"
                    />
                    <span className="textSemiBold">
                        Central de ajuda
                    </span>
                </div>
                <span
                    onClick={handleNotificationClick}
                    className="containerIcon hoverBgCursorOnly marginRight5"
                >
                    <NotificationIcon
                        title="Icone de notificação"
                        className="icon colorIconDefault"
                    />
                </span>
                <span
                    onClick={handleProfileClick}
                    className={classNames(style.profile, 'hoverBgCursorOnly')}
                >
                    <img title="Usuario" src="/profile/usuario.png" alt="Usuário" />
                </span>

                <ProfileMenu isProfileMenuVisible={isProfileMenuVisible} />
                <NotificationsList
                    isNotificationsListVisible={isNotificationsListVisible}
                    handleNotificationClick={handleNotificationClick}
                />
            </div>
        </div>
    )
}
