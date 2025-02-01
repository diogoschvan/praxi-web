import classNames from 'classnames'

import style from '@/styles/List.module.css'

import EventProcedureList from '@/components/modules/Register/EventProcedure/EventProcedureList'

export default function index() {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))

    return (
        <>
            {permissions.includes('scheduling.eventProcedure.list') && (
                <div className={classNames(style.container, 'flexColumnCenter')}>
                    <div className="flexColumnCenter">
                        <div className={style.containerHeader}>
                            <span className="textBoldTitle">Listagem de Procedimentos</span>
                        </div>
                        <EventProcedureList />
                    </div>
                </div>
            )}
        </>
    )
}
