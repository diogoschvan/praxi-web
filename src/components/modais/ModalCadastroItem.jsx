import React, { useState } from 'react'
import classNames from 'classnames'

import style from '@/styles/modais/ModalCadastroItem.module.css'

import CloseIcon from '@/assets/icons/CloseIcon'
import BoxIcon from '@/assets/icons/BoxIcon'
import PlusIcon from '@/assets/icons/PlusIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'

export default function ModalCadastroItem({ onClose, onToggleCategory }) {
    const [isChecked, setIsChecked] = useState(false)

    const handleToggle = () => {
        setIsChecked(!isChecked)
    }

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                <div className={style.modalHeaderBar}>
                    <h2 className="textBoldTitle">Cadastrar item padrão</h2>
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
                                        <BoxIcon
                                            className={classNames(
                                                style.imagePlaceholderIcon,
                                                'colorIconDefault'
                                            )}
                                        />
                                    </span>
                                </div>
                                <div className={style.uploadInstructionsContainer}>
                                    <span className="text">
                                        Selecione um arquivo JPG ou PNG do seu dispositivo
                                    </span>
                                    <span className={classNames(style.imageUploadButton, 'text')}>
                                        Escolher imagem
                                    </span>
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
                                />
                            </div>

                            <div className={style.formFieldGroup}>
                                <div className={style.categoryFieldContainer}>
                                    <label className="text">Categoria</label>
                                    <div
                                        onClick={onToggleCategory}
                                        className={style.addCategoryButton}
                                    >
                                        <PlusIcon
                                            className={classNames('icon', style.iconColored)}
                                        />
                                        <span className={classNames('text', style.textColored)}>
                                            Adicionar
                                        </span>
                                    </div>
                                </div>
                                <div className={style.categoryInputWrapper}>
                                    <input
                                        type="text"
                                        className={style.textInput}
                                        placeholder="Digite"
                                    />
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
                            <input type="text" className={style.textInput} placeholder="Digite" />
                        </div>

                        <div className={style.formFieldGroup}>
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
                </div>

                {/* Estoque */}
                <div className={style.stockInfoSection}>
                    <label className="textBoldTitle">Estoque</label>
                    <div className={style.stockFieldsRow}>
                        <div className={style.formFieldGroup}>
                            <label className="text">Estoque mínimo</label>
                            <input type="text" className={style.textInput} placeholder="0" />
                        </div>
                        <div className={style.formFieldGroup}>
                            <label className="text">Estoque máximo</label>
                            <input type="text" className={style.textInput} placeholder="0" />
                        </div>
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button className={style.primaryActionButton}>Cadastrar</button>
                </div>
            </div>
        </div>
    )
}
