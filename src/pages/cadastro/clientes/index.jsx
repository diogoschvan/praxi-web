import classNames from 'classnames'

import style from '@/styles/List.module.css'

import ClientFilter from '@/components/modules/Register/Client/ClientFilter'
import ClientList from '@/components/modules/Register/Client/ClientList'

export default function index() {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    
    return (
        <>
            {permissions.includes('scheduling.client.list') && (
                <div className={classNames(style.container, 'flexColumnCenter')}>
                    <div className="flexColumnCenter">
                        <div className={style.containerHeader}>
                            <span className="textBoldTitle">Listagem de Clientes</span>
                        </div>
                        <ClientFilter />
                        <ClientList />
                    </div>
                </div>
            )}
        </>
    )
}
