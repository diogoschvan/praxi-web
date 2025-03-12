import { useState, useEffect, useRef } from 'react'
import classNames from 'classnames'

import style from '@/styles/layout/navbar/Navbar.module.css'

import ProfileMenu from '@/components/modules/Navbar/ProfileMenu'
import NotificationsList from '@/components/modules/Navbar/NotificationsList'

import { getUser } from '@/pages/api/Register/user'
import MenuIcon from '@/assets/icons/MenuIcon'
import CloseIcon from '@/assets/icons/CloseIcon'
import BrandLogo from '@/assets/icons/logos/BrandLogo'
import HelpIcon from '@/assets/icons/HelpIcon'
import NotificationIcon from '@/assets/icons/NotificationIcon'

export default function Navbar({ toggleSidebar }) {
    const [isMenuVisible, setisMenuVisible] = useState(false)
    const [isProfileMenuVisible, setisProfileMenuVisible] = useState(false)
    // const [isNotificationsListVisible, setIsNotificationsListVisible] = useState(false)
    const [user, setUser] = useState('')
    const menuRef = useRef(null)

    const fetchUser = async () => {
        try {
            const output = await getUser(localStorage.getItem('user_id'))
            setUser(output.data)
        } catch (error) {
            console.error('Erro:', error)
        }
    }

    const handleMenuIconClick = () => {
        setisMenuVisible(!isMenuVisible)
        toggleSidebar()
    }

    const handleProfileClick = () => {
        setisProfileMenuVisible(!isProfileMenuVisible)
    }

    const handleProfileClose = () => {
        setisProfileMenuVisible(false);
    };

    // const handleNotificationClick = () => {
    //     setIsNotificationsListVisible(!isNotificationsListVisible)
    // }

    useEffect(() => {
        fetchUser()
    }, [])

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target) && isMenuVisible) {
                setisMenuVisible(false)
                toggleSidebar()
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [isMenuVisible])

    return (
        <div className={style.navbar} ref={menuRef}>
            <div className="marginLeft10 flexCenterGap10">
                <span onClick={handleMenuIconClick} className="containerIcon hoverBgCursorOnly">
                    {isMenuVisible ? (
                        <CloseIcon title="Close Icon" className="icon colorIconDefault iconAnimation" />
                    ) : (
                        <MenuIcon title="Menu Icon" className="icon colorIconDefault iconAnimation" />
                    )}
                </span>
                <BrandLogo title="Logo Marca" />
            </div>

            <div className="flexCenter">
                {/* <div title="Central de ajuda" className={classNames(style.containerHelpCenter, 'hoverBgCursorOnly')}>
                    <HelpIcon className="icon marginRight5 colorIconDefault" />
                    <span className="textSemiBold">Central de ajuda</span>
                </div> */}
                {/* <span onClick={handleNotificationClick} className="containerIcon hoverBgCursorOnly marginRight5">
                    <NotificationIcon title="Icone de notificação" className="icon colorIconDefault" />
                </span> */}
                <span onClick={handleProfileClick} className={classNames(style.profile, 'hoverBgCursorOnly')}>
                    <img title="Usuario" src={process.env.NEXT_PUBLIC_API_URL + '/' + user?.path_image} alt="Usuário" />
                </span>

                {/* <NotificationsList isNotificationsListVisible={isNotificationsListVisible} handleNotificationClick={handleNotificationClick} /> */}
                <ProfileMenu 
                    isProfileMenuVisible={isProfileMenuVisible} 
                    name={user?.name} 
                    pathImage={user?.path_image} 
                    onClose={handleProfileClose} 
                />
            </div>
        </div>
    )
}
