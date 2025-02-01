import { useState } from 'react'
import classNames from 'classnames'

import style from '@/styles/profile/UserInfo.module.css'

import EditIcon from '@/assets/icons/EditIcon'
import UserModal from '@/components/modais/UserModal'

export default function UserInfo({ user }) {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [isModalUserVisible, setIsModalUserVisible] = useState(false)

    const handleEditProfile = () => {
        if (permissions.includes('system.user.update')) {
            setIsModalUserVisible(true)
        }
    }

    const onClose = () => {
        setIsModalUserVisible(false)
    }

    const fetchGetUser = async (userId) => {
        try {
            const response = await getUser(userId)
            setUser(response.data)
        } catch (error) {
            console.error('Error fetching user:', error)
        }
    }

    if (!user) {
        return <div>Carregando...</div>
    }

    const canEdit = permissions.includes('system.user.update')

    return (
        <>
            {permissions.includes('system.user.show') && (
                <div className={style.userInfoContainer}>
                    <div className={style.userInfoRow}>
                        <label className={style.userInfoLabel}>Nome</label>
                        <span className={style.userInfoValue}>{user.name}</span>
                    </div>

                    <div className={style.userInfoRow}>
                        <span className={style.userInfoLabel}>Usuario</span>
                        <span className={style.userInfoValue}>{user.username}</span>
                    </div>

                    <div className={style.userInfoRow}>
                        <span className={style.userInfoLabel}>Email</span>
                        <span className={style.userInfoValue}>{user.email}</span>
                    </div>

                    <div className={style.userInfoRow}>
                        <span className={style.userInfoLabel}>Telefone</span>
                        <span className={style.userInfoValue}>{user.phone_number}</span>
                    </div>

                    <div
                        className={classNames(style.editProfileContainer, {
                            [style.disabled]: !canEdit
                        })}
                        onClick={handleEditProfile}
                        title={!canEdit ? 'Você não tem acesso para editar as informações' : ''}
                    >
                        <div className={style.editProfileButton}>
                            <EditIcon className={style.icon} />
                            <span className={style.editText}>Editar informações</span>
                        </div>
                    </div>

                    {isModalUserVisible && <UserModal onClose={onClose} userId={user.id} onEventChange={fetchGetUser} />}
                </div>
            )}
        </>
    )
}
