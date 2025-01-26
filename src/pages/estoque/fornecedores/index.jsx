import classNames from 'classnames'

import style from '@/styles/List.module.css'

import SupplierFilter from '@/components/modules/Estoque/Supplier/SupplierFilter'
import SupplierList from '@/components/modules/Estoque/Supplier/SupplierList'

export default function index() {
    return (
        <div className={classNames(style.container, 'flexColumnCenter')}>
            <div className="flexColumnCenter">
                <div className={style.containerHeader}>
                    <span className="textBoldTitle">Listagem de Fornecedores</span>
                </div>
                <SupplierFilter />
                <SupplierList />
            </div>
        </div>
    )
}
