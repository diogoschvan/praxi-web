import classNames from 'classnames'

import style from '@/styles/List.module.css'

import UserFilter from '@/components/modules/Register/User/UserFilter'
import UserList from '@/components/modules/Register/User/UserList'

export default function index() {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))

    return (
        <>
            {permissions.includes('system.user.list') && (
                <div className={classNames(style.container, 'flexColumnCenter')}>
                    <div className="flexColumnCenter">
                        <div className={style.containerHeader}>
                            <span className="textBoldTitle">Listagem de Usuarios</span>
                        </div>
                        <UserFilter />
                        <UserList />
                    </div>
                </div>
            )}
        </>
    )
}
