import React from 'react'
import classNames from 'classnames'

import style from '@/styles/modais/DeleteItemModal.module.css'

import WarningIcon from '@/assets/icons/WarningIcon'
import TrashIcon from '@/assets/icons/TrashIcon'
import UserIcon from '@/assets/icons/ProfileIcon'
import CriticalIcon from '@/assets/icons/CriticalIcon'

export default function AlertModal({ onClose, text, subText, type, proceed }) {
    // Definir cores e ícones com base no tipo
    const typeConfig = {
        user: {
            color: 'red',
            icon: <UserIcon className={style.userIcon} />
        },
        item: {
            color: 'blue',
            icon: <TrashIcon className={style.trashIcon} />
        },
        data: {
            color: 'orange',
            icon: <WarningIcon className={style.warningIcon} />
        },
        critical: {
            color: 'darkred',
            icon: <CriticalIcon className={style.criticalIcon} />
        }
    }

    const currentTypeConfig = typeConfig[type] || typeConfig['item']

    return (
        <div className={style.deleteModalOverlay}>
            <div className={style.deleteModalBox} style={{ borderColor: currentTypeConfig.color }}>
                <div className={style.deleteModalIconContainer}>{currentTypeConfig.icon}</div>

                <div className={style.deleteModalContent}>
                    <span className={style.deleteModalText} style={{ color: currentTypeConfig.color }}>
                        {text}
                    </span>
                    <p className={style.deleteModalSubText}>{subText}</p>
                </div>

                <div className={style.deleteModalActions}>
                    <button className={classNames('text', style.deleteModalCancelButton)} onClick={onClose}>
                        Cancelar
                    </button>
                    <button
                        className={classNames('text', style.deleteModalConfirmButton)}
                        style={{ backgroundColor: currentTypeConfig.color }}
                        onClick={proceed} // Fix the onClick handler to call proceed
                    >
                        {type === 'critical' ? 'Deletar Permanentemente' : 'Prosseguir'}
                    </button>
                </div>
            </div>
        </div>
    )
}
