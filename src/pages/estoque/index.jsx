import classNames from 'classnames'

import style from '@/styles/List.module.css'

import ProductList from '@/components/modules/Estoque/Product/ProductList'
import ProductFilter from '@/components/modules/Estoque/Product/ProductFilter'

export default function index() {
    return (
        <div className={classNames(style.container, 'flexColumnCenter')}>
            <div className="flexColumnCenter">
                <div className={style.containerHeader}>
                    <span className="textBoldTitle">Controle de estoque</span>
                </div>
                <ProductFilter />
                <ProductList />
            </div>
        </div>
    )
}
