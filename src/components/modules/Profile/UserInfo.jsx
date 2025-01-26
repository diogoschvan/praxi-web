import { useState } from 'react'

import style from '@/styles/profile/UserInfo.module.css'

import EditIcon from '@/assets/icons/EditIcon'
import UserModal from '@/components/modais/UserModal'

export default function UserInfo({ user }) {
    const [isModalUserVisible, setIsModalUserVisible] = useState(false)

    const handleEditProfile = () => {
        setIsModalUserVisible(true)
    }

    const onClose = () => {
        setIsModalUserVisible(false)
    }

    if (!user) {
        return <div>Carregando...</div>
    }

    return (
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

            <div className={style.editProfileContainer} onClick={handleEditProfile}>
                <div className={style.editProfileButton}>
                    <EditIcon className={style.icon} />
                    <span className={style.editText}>Editar informações</span>
                </div>
            </div>

            {isModalUserVisible && <UserModal onClose={onClose} userId={user.id} onEventChange={fetchGetUser} />}
        </div>
    )
}