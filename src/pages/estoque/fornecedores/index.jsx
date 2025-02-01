import classNames from 'classnames'

import style from '@/styles/List.module.css'

import SupplierFilter from '@/components/modules/Estoque/Supplier/SupplierFilter'
import SupplierList from '@/components/modules/Estoque/Supplier/SupplierList'

export default function index() {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))

    return (
        <>
            {permissions.includes('stock.supplier.list') && (
                <div className={classNames(style.container, 'flexColumnCenter')}>
                    <div className="flexColumnCenter">
                        <div className={style.containerHeader}>
                            <span className="textBoldTitle">Listagem de Fornecedores</span>
                        </div>
                        <SupplierFilter />
                        <SupplierList />
                    </div>
                </div>
            )}
        </>
    )
}
