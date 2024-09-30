import classNames from 'classnames'

import style from '@/styles/inventory/Inventory.module.css'

import InventoryList from '@/components/modules/Estoque/InventoryList'
import InventoryFilter from '@/components/modules/Estoque/InventoryFilter'

export default function index() {
    return (
        <div className={classNames(style.containerInventory, 'flexColumnCenter', 'naoSelecionavel')}>
            <div className="flexColumnCenter">
                <div className={style.containerHeader}>
                    <span className="textBoldTitle">Controle de estoque</span>
                </div>
                <InventoryFilter />
                <InventoryList />
            </div>
        </div>
    )
}
