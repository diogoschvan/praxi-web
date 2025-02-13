import { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/profile/Profile.module.css'
import UserInfo from '@/components/modules/Profile/UserInfo'

import InfoIcon from '@/assets/icons/InfoIcon'
import CloseIcon from '@/assets/icons/CloseIcon'
import { getUser } from '@/pages/api/Register/user'

export default function ProfilePage() {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [user, setUser] = useState({})
    const img = process.env.NEXT_PUBLIC_API_URL + '/storage/images/default_user_image.png'
    const [isUserInfoVisible, setIsUserInfoVisible] = useState(false)
    const [isWideScreen, setIsWideScreen] = useState(window.innerWidth > 1222)
    const [hasOpenedOnce, setHasOpenedOnce] = useState(false)

    const fetchGetUser = async (userId) => {
        try {
            const response = await getUser(userId)
            setUser(response.data)
        } catch (error) {
            console.error('Error fetching user:', error)
        }
    }

    const handleToggleUserInfo = () => {
        setIsUserInfoVisible(!isUserInfoVisible)
    }

    useEffect(() => {
        const userId = localStorage.getItem('user_id')
        if (userId) {
            fetchGetUser(userId)
        }
    }, [])

    useEffect(() => {
        const handleResize = () => {
            const isWide = window.innerWidth > 1222
            setIsWideScreen(isWide)
            if (!isWide && !hasOpenedOnce) {
                setIsUserInfoVisible(true)
                setHasOpenedOnce(true)
            }
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [hasOpenedOnce])

    return (
        <>
            {permissions.includes('system.user.show') && (
                <div className={style.profilePageContainer}>
                    {(isWideScreen || !isUserInfoVisible) && (
                        <div className={style.sidebarProfileContainer}>
                            <div>
                                <span className={classNames(style.sidebarProfileTitle, 'textBoldTitle')}>Perfil</span>
                            </div>
                            <div className={classNames(style.profileSection, 'flexColumnCenter')}>
                                <div className={style.profileInfoContainer}>
                                    <span className={style.profileImageWrapper}>
                                        <img
                                            className={style.profileImage}
                                            title="Usuário"
                                            src={user.path_image ? process.env.NEXT_PUBLIC_API_URL + '/' + user.path_image : img}
                                            alt="Usuário"
                                        />
                                    </span>
                                    <span className={classNames(style.profileName, 'textBoldTitle')}>{user.name}</span>
                                </div>
                                <div className={style.profileActionsContainer}>
                                    <div className={classNames(style.profileNavigation, 'flexCenterGap5')} onClick={handleToggleUserInfo}>
                                        <div className={style.navIcon}>
                                            <InfoIcon className="icon" />
                                            <span className={classNames(style.navText, 'text')}>Informações</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {(isWideScreen || isUserInfoVisible) && (
                        <div className={style.informationContainer}>
                            <div className={style.informationHeader}>
                                <span className={classNames(style.informationTitle, 'textBoldTitle')}>Informações</span>
                                <span className={classNames('containerIcon', 'hoverBgCursorOnly', style.onClose)} onClick={handleToggleUserInfo}>
                                    <CloseIcon />
                                </span>
                            </div>
                            <div className={classNames(style.informationContent, 'flexColumnCenter')}>
                                <UserInfo user={user} />
                            </div>
                        </div>
                    )}
                </div>
            )}
        </>
    )
}