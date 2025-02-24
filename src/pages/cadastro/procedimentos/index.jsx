import { useState } from 'react'
import classNames from 'classnames'

import style from '@/styles/List.module.css'

import EventProcedureFilter from '@/components/modules/Register/EventProcedure/EventProcedureFilter'
import EventProcedureList from '@/components/modules/Register/EventProcedure/EventProcedureList'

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
            {permissions.includes('scheduling.eventProcedure.list') && (
                <div className={classNames(style.wrapper, 'flexColumnCenter')}>
                    <div className={classNames(style.contentContainer, 'flexColumnCenter')}>
                        <div className={style.sectionHeader}>
                            <span className="textBoldTitle">Listagem de Procedimentos</span>
                        </div>
                        <EventProcedureFilter setFilterState={setFilterState} />
                        <EventProcedureList filterState={filterState} setFilterState={setFilterState} />
                    </div>
                </div>
            )}
        </div>
    )
}
