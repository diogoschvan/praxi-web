import classNames from 'classnames'

import style from '@/styles/List.module.css'

import GroupList from '@/components/modules/Settings/Group/GroupList'

export default function index() {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))

    return (
        <>
            {permissions.includes('system.group.list') && (
                <div className={classNames(style.wrapper, 'flexColumnCenter')}>
                    <div className={classNames(style.contentContainer, 'flexColumnCenter')}>
                        <div className={style.sectionHeader}>
                            <span className="textBoldTitle">Listagem Grupos de Permissões</span>
                        </div>
                        <GroupList />
                    </div>
                </div>
            )}
        </>
    )
}
