import style from '@/styles/inventory/InventoryFilter.module.css'

import PlusIcon from '@/assets/icons/PlusIcon'

export default function InventoryFilter() {
    return (
        <div className={style.containerFilter}>
            <div className="flexCenter paddingLeft20">
                <PlusIcon className={style.icon} />
                <span className="textSemiBold">Adicionar filtro</span>
            </div>
        </div>
    )
}
