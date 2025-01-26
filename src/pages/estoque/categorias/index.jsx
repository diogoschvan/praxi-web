import classNames from 'classnames'

import style from '@/styles/List.module.css'

import CategoryFilter from '@/components/modules/Estoque/Category/CategoryFilter'
import CategoryList from '@/components/modules/Estoque/Category/CategoryList'

export default function index() {
    return (
        <div className={classNames(style.container, 'flexColumnCenter')}>
            <div className="flexColumnCenter">
                <div className={style.containerHeader}>
                    <span className="textBoldTitle">Listagem de Categorias</span>
                </div>
                <CategoryFilter />
                <CategoryList />
            </div>
        </div>
    )
}
