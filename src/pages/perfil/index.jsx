import { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/profile/Profile.module.css'
import UserInfo from '@/components/modules/Profile/UserInfo'

import InfoIcon from '@/assets/icons/InfoIcon'
import { getUser } from '@/pages/api/Register/user'

export default function ProfilePage() {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [user, setUser] = useState({})
    const img = process.env.NEXT_PUBLIC_API_URL + '/storage/images/default_user_image.png'

    const fetchGetUser = async (userId) => {
        try {
            const response = await getUser(userId)
            setUser(response.data)
        } catch (error) {
            console.error('Error fetching user:', error)
        }
    }

    useEffect(() => {
        const userId = localStorage.getItem('user_id')
        if (userId) {
            fetchGetUser(userId)
        }
    }, [])

    return (
        <>
            {permissions.includes('system.user.show') && (
                <div className={style.profilePageContainer}>
                    {/* Sidebar com o perfil */}
                    <div className={style.sidebarProfileContainer}>
                        <span className={classNames(style.sidebarProfileTitle, 'textBoldTitle')}>Perfil</span>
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
                                <div className={classNames(style.profileNavigation, 'flexCenterGap5')}>
                                    <div className={style.navIcon}>
                                        <InfoIcon className="icon" />
                                        <span className={classNames(style.navText, 'text')}>Informações</span>
                                    </div>
                                </div>
                                {/* <div className={classNames(style.profileNavigation, 'flexCenterGap5')}>
                            <span className={style.navIcon}>ℹ️</span>
                            <span className={style.navText}>Planos</span>
                        </div> */}
                            </div>
                        </div>
                    </div>

                    {/* Informações do perfil */}
                    <div className={style.informationContainer}>
                        <span className={classNames(style.informationTitle, 'textBoldTitle')}>Informações</span>
                        <div className={classNames(style.informationContent, 'flexColumnCenter')}>
                            <UserInfo user={user} />
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
