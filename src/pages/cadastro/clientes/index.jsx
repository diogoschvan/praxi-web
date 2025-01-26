import classNames from 'classnames'

import style from '@/styles/List.module.css'

import ClientFilter from '@/components/modules/Register/Client/ClientFilter'
import ClientList from '@/components/modules/Register/Client/ClientList'

export default function index() {
    return (
        <div className={classNames(style.container, 'flexColumnCenter')}>
            <div className="flexColumnCenter">
                <div className={style.containerHeader}>
                    <span className="textBoldTitle">Listagem de Clientes</span>
                </div>
                <ClientFilter />
                <ClientList />
            </div>
        </div>
    )
}
