import React, { useEffect, useState } from 'react'

import style from '@/styles/modais/CadastroCategoryModal.module.css'

import { getProductCategory, postProductCategory, updateProductCategory } from '@/pages/api/Stock/stock'
import CloseIcon from '@/assets/icons/CloseIcon'

export default function CadastroCategoryModal({ onClose, categoryId, onEventChange }) {
    const [category, setCategory] = useState({
        name: '',
        status: true
    })

    const handleToggle = () => {
        setCategory((prev) => ({ ...prev, status: !prev?.status }))
    }

    const fetchGetProductCategorry = async (id) => {
        const response = await getProductCategory(id)
        setCategory(response.data)
    }

    const handleSubmit = async (category) => {
        console.log(category)
        categoryId ? await updateProductCategory(categoryId, category) : await postProductCategory(category)

        onEventChange()
        onClose()
    }

    useEffect(() => {
        if (categoryId) {
            fetchGetProductCategorry(categoryId)
        }
    }, [categoryId])

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                <div className={style.modalHeaderBar}>
                    <h2 className="textBoldTitle">{categoryId ? 'Atualizar Categoria' : 'Nova Categoria'}</h2>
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
                            value={category?.name}
                            onChange={(e) => setCategory((category) => ({ ...category, name: e.target.value }))}
                        />
                    </div>
                    <div>
                        <label className="text">Ativo</label>
                        <span className={style.toggleSwitchContainer}>
                            <label className="switch">
                                <input type="checkbox" checked={category?.status} onChange={handleToggle} />
                                <span className="slider round"></span>
                            </label>
                        </span>
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button className={style.primaryActionButton} onClick={() => handleSubmit(category)}>
                        {categoryId ? 'Atualizar' : 'Cadastrar'}
                    </button>
                </div>
            </div>
        </div>
    )
}
