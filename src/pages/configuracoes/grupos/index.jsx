import { useState } from 'react'
import classNames from 'classnames'

import style from '@/styles/List.module.css'

import GroupList from '@/components/modules/Settings/Group/GroupList'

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
            {permissions.includes('system.group.list') && (
                <div className={classNames(style.wrapper, 'flexColumnCenter')}>
                    <div className={classNames(style.contentContainer, 'flexColumnCenter')}>
                        <div className={style.sectionHeader}>
                            <span className="textBoldTitle">Listagem Grupos de Permissões</span>
                        </div>
                        <GroupList setFilterState={setFilterState} />
                    </div>
                </div>
            )}
        </div>
    )
}
