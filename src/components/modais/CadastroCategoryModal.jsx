import React, { useState } from 'react'

import style from '@/styles/modais/CadastroCategoryModal.module.css'

import { postProductCategory } from '@/pages/api/Stock/stock'
import CloseIcon from '@/assets/icons/CloseIcon'

export default function CadastroCategoryModal({ onClose }) {
    const [category, setCategory] = useState({
        name: '',
        status: true
    })

    const handleToggle = () => {
        setCategory((prev) => ({ ...prev, active: !prev.active }))
    }

    const handleSubmit = async (category) => {

        await postProductCategory(category)

        onClose()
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
                        <input
                            type="text"
                            className={style.textInput}
                            placeholder="Digite"
                            onChange={(e) => setCategory((category) => ({ ...category, name: e.target.value }))}
                        />
                    </div>
                    <div>
                        <label className="text">Ativo</label>
                        <span className={style.toggleSwitchContainer}>
                            <label className="switch">
                                <input type="checkbox" checked={category.status} onChange={handleToggle} />
                                <span className="slider round"></span>
                            </label>
                        </span>
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button className={style.primaryActionButton} onClick={() => handleSubmit(category)}>
                        Cadastrar
                    </button>
                </div>
            </div>
        </div>
    )
}
