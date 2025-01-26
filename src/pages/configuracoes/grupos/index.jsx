import classNames from 'classnames'

import style from '@/styles/List.module.css'

import GroupList from '@/components/modules/Settings/Group/GroupList'

export default function index() {
    return (
        <div className={classNames(style.container, 'flexColumnCenter')}>
            <div className="flexColumnCenter">
                <div className={style.containerHeader}>
                    <span className="textBoldTitle">Listagem Grupos de Permissões</span>
                </div>
                <GroupList />
            </div>
        </div>
    )
}
