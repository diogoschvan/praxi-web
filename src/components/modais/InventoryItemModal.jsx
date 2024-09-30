import React, { useState, useEffect } from 'react'
import classNames from 'classnames'
import style from '@/styles/modais/InventoryItemModal.module.css'

import CloseIcon from '@/assets/icons/CloseIcon'
import BoxIcon from '@/assets/icons/BoxIcon'
import PlusIcon from '@/assets/icons/PlusIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'

export default function InventoryItemModal({ onClose, onToggleCategory, item }) {
    // Use o item recebido para inicializar os campos no modo de edição
    const [isChecked, setIsChecked] = useState(item ? item.ativo : false)
    const [name, setName] = useState(item ? item.nome : '')
    const [barcode, setBarcode] = useState(item ? item.codigoBarras : '')
    const [minStock, setMinStock] = useState(item ? item.estoqueMinimo : '')
    const [maxStock, setMaxStock] = useState(item ? item.estoqueMaximo : '')

    const handleToggle = () => {
        setIsChecked(!isChecked)
    }

    const handleSubmit = () => {
        if (item) {
            // Lógica para editar o item
            console.log('Salvando item editado', { name, barcode, isChecked, minStock, maxStock })
        } else {
            // Lógica para cadastrar um novo item
            console.log('Cadastrando novo item', { name, barcode, isChecked, minStock, maxStock })
        }
        onClose()
    }

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                <div className={style.modalHeaderBar}>
                    <h2 className="textBoldTitle">{item ? 'Editar item' : 'Cadastrar item padrão'}</h2>
                    <span className="containerIcon hoverBgCursorOnly" onClick={onClose}>
                        <CloseIcon />
                    </span>
                </div>

                {/* Imagem */}
                <div className={style.itemFormContainer}>
                    <div className={style.formRowLayout}>
                        <div className={style.imageFieldSection}>
                            <label className="text" htmlFor="imageInput">
                                Imagem
                            </label>
                            <div className={classNames(style.imageUploadWrapper, 'flexCenter')}>
                                <div className={style.imagePreviewBox}>
                                    <span className="flexCenter">
                                        <BoxIcon className={classNames(style.imagePlaceholderIcon, 'colorIconDefault')} />
                                    </span>
                                </div>
                                <div className={style.uploadInstructionsContainer}>
                                    <span className="text">Selecione um arquivo JPG ou PNG do seu dispositivo</span>
                                    <span className={classNames(style.imageUploadButton, 'text')}>Escolher imagem</span>
                                </div>
                            </div>
                        </div>

                        <div className={style.formSection}>
                            <div className={style.formFieldGroup}>
                                <label className="text">Nome*</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className={style.formFieldGroup}>
                                <div className={style.categoryFieldContainer}>
                                    <label className="text">Categoria</label>
                                    <div onClick={onToggleCategory} className={style.addCategoryButton}>
                                        <PlusIcon className={classNames('icon', style.iconColored)} />
                                        <span className={classNames('text', style.textColored)}>Adicionar</span>
                                    </div>
                                </div>
                                <div className={style.categoryInputWrapper}>
                                    <input type="text" className={style.textInput} placeholder="Digite" />
                                    <span className={style.inputDropdownIcon}>
                                        <ArrowDownIcon className="icon colorIconDefault" />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Código de barras e Ativo */}
                    <div className={style.formRowLayout}>
                        <div className={style.formFieldGroup}>
                            <label className="text">Código de barras</label>
                            <input
                                type="text"
                                className={style.textInput}
                                placeholder="Digite"
                                value={barcode}
                                onChange={(e) => setBarcode(e.target.value)}
                            />
                        </div>

                        <div className={style.formFieldGroup}>
                            <label className="text">Ativo</label>
                            <span className={style.toggleSwitchContainer}>
                                <label className="switch">
                                    <input type="checkbox" checked={isChecked} onChange={handleToggle} />
                                    <span className="slider round"></span>
                                </label>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Estoque */}
                <div className={style.stockInfoSection}>
                    <label className="textBoldTitle">Estoque</label>
                    <div className={style.stockFieldsRow}>
                        <div className={style.formFieldGroup}>
                            <label className="text">Estoque mínimo</label>
                            <input
                                type="text"
                                className={style.textInput}
                                placeholder="0"
                                value={minStock}
                                onChange={(e) => setMinStock(e.target.value)}
                            />
                        </div>
                        <div className={style.formFieldGroup}>
                            <label className="text">Estoque máximo</label>
                            <input
                                type="text"
                                className={style.textInput}
                                placeholder="0"
                                value={maxStock}
                                onChange={(e) => setMaxStock(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button className={style.primaryActionButton} onClick={handleSubmit}>
                        {item ? 'Salvar' : 'Cadastrar'}
                    </button>
                </div>
            </div>
        </div>
    )
}
