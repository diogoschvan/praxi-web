import classNames from 'classnames'

import style from '@/styles/List.module.css'

import CategoryFilter from '@/components/modules/Estoque/Category/CategoryFilter'
import CategoryList from '@/components/modules/Estoque/Category/CategoryList'

export default function index() {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))

    return (
        <>
            {permissions.includes('stock.category.list') && (
                <div className={classNames(style.container, 'flexColumnCenter')}>
                    <div className="flexColumnCenter">
                        <div className={style.containerHeader}>
                            <span className="textBoldTitle">Listagem de Categorias</span>
                        </div>
                        <CategoryFilter />
                        <CategoryList />
                    </div>
                </div>
            )}
        </>
    )
}
