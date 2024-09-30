import classNames from 'classnames'

import style from '@/styles/utilities/EmptyListMessage.module.css'

import InfoIcon from '@/assets/icons/InfoIcon'
import PlusIcon from '@/assets/icons/PlusIcon'

export default function EmptyListMessage({
    onAddItemClick,
    text = 'Hmm, está vazio por aqui!',
    subText = 'Nenhum registro encontrado',
    hasButton = true
}) {
    return (
        <div className={classNames(style.containerEmpty, 'flexColumnCenterGap20')}>
            <div className="flexColumnCenterGap10">
                <span className={style.containerInfoIcon}>
                    <InfoIcon className={style.icon} />
                </span>
                <div className="flexColumnCenter">
                    <span className="textBoldTitle">{text}</span>
                    <span className="text">{subText}</span>
                </div>
            </div>
            {hasButton && (
                <div onClick={onAddItemClick} className={style.addItemContainer}>
                    <PlusIcon />
                    <span className="text">Adicionar um novo item</span>
                </div>
            )}
        </div>
    )
}
