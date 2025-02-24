import { useState } from 'react'
import classNames from 'classnames'

import style from '@/styles/List.module.css'

import ClientFilter from '@/components/modules/Register/Client/ClientFilter'
import ClientList from '@/components/modules/Register/Client/ClientList'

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
            {permissions.includes('scheduling.client.list') && (
                <div className={classNames(style.wrapper, 'flexColumnCenter')}>
                    <div className={classNames(style.contentContainer, 'flexColumnCenter')}>
                        <div className={style.sectionHeader}>
                            <span className="textBoldTitle">Listagem de Clientes</span>
                        </div>
                        <ClientFilter setFilterState={setFilterState} />
                        <ClientList filterState={filterState} setFilterState={setFilterState} />
                    </div>
                </div>
            )}
        </div>
    )
}
