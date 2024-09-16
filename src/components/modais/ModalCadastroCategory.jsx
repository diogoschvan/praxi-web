import React, { useState } from 'react'

import style from '@/styles/modais/ModalCadastroCategory.module.css'

import CloseIcon from '@/assets/icons/CloseIcon'

export default function ModalCadastroCategory({ onClose }) {
    const [isChecked, setIsChecked] = useState(false)

    const handleToggle = () => {
        setIsChecked(!isChecked)
    }

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                <div className={style.modalHeaderBar}>
                    <h2 className="textBoldTitle">Nova categoria</h2>
                    <span className="containerIcon hoverBgCursorOnly" onClick={onClose}>
                        <CloseIcon />
                    </span>
                </div>

                <div className={style.formSection}>
                    <div className={style.formFieldGroup}>
                        <label className="text">Nome*</label>
                        <input type="text" className={style.textInput} placeholder="Digite" />
                    </div>
                    <div>
                        <label className="text">Ativo</label>
                        <span className={style.toggleSwitchContainer}>
                            <label className="switch">
                                <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={handleToggle}
                                />
                                <span className="slider round"></span>
                            </label>
                        </span>
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button className={style.primaryActionButton} onClick={onClose}>
                        Cadastrar
                    </button>
                </div>
            </div>
        </div>
    )
}
