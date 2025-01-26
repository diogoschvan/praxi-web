import classNames from 'classnames'

import style from '@/styles/List.module.css'

import UserFilter from '@/components/modules/Register/User/UserFilter'
import UserList from '@/components/modules/Register/User/UserList'

export default function index() {
    return (
        <div className={classNames(style.container, 'flexColumnCenter')}>
            <div className="flexColumnCenter">
                <div className={style.containerHeader}>
                    <span className="textBoldTitle">Listagem de Usuarios</span>
                </div>
                <UserFilter />
                <UserList />
            </div>
        </div>
    )
}
