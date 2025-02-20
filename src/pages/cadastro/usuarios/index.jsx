import { useState } from 'react'
import classNames from 'classnames'

import style from '@/styles/List.module.css'

import UserFilter from '@/components/modules/Register/User/UserFilter'
import UserList from '@/components/modules/Register/User/UserList'

export default function index() {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [filterState, setFilterState] = useState({
        filter: {},
        searchQuery: '',
        page: 1,
        perPage: 10,
        url: null
    })

    return (
        <div className={style.container}>
            {permissions.includes('system.user.list') && (
                <div className={classNames(style.wrapper, 'flexColumnCenter')}>
                    <div className={classNames(style.contentContainer, 'flexColumnCenter')}>
                        <div className={style.sectionHeader}>
                            <span className="textBoldTitle">Listagem de Usuarios</span>
                        </div>
                        <UserFilter setFilterState={setFilterState} />
                        <UserList filterState={filterState} setFilterState={setFilterState} />
                    </div>
                </div>
            )}
        </div>
    )
}
