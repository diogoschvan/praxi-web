import React, { useState, useEffect } from 'react'
import classNames from 'classnames'
import style from '@/styles/modais/ClientModal.module.css'

import CloseIcon from '@/assets/icons/CloseIcon'
import BoxIcon from '@/assets/icons/BoxIcon'

export default function ClientModal({ onClose, onToggleCategory, item }) {
    // Use o item recebido para inicializar os campos no modo de edição
    const [isChecked, setIsChecked] = useState({
        user_active: item ? item.active : true,
        notify_email: item ? item.notify_email : false,
        notify_sms: item ? item.notify_sms : false,
        notify_whatsapp: item ? item.notify_whatsapp : false
    })
    const [name, setName] = useState(item ? item.nome : '')
    const [email, setEmail] = useState(item ? item.email : '')
    const [phone, setPhone] = useState(item ? item.phone : '')
    const [dateOfBirth, setDateOfBirth] = useState(item ? item.dateOfBirth : '')
    const [cpf, setCpf] = useState(item ? item.cpf : '')
    const [rg, setRg] = useState(item ? item.rg : '')
    const [gender, setGender] = useState(item ? item.gender : '')

    const handleToggle = (field) => {
        setIsChecked((prevState) => ({
            ...prevState,
            [field]: !prevState[field]
        }))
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

                <div className={style.modalBody}>
                    <div className={style.itemFormContainer}>
                        <div className={style.formRowLayout}>
                            <div className={style.imageFieldSection}>
                                <label className="textSemiBold" htmlFor="imageInput">
                                    Foto
                                </label>
                                <div className={classNames(style.imageUploadWrapper, 'flexCenter')}>
                                    <div className={style.imagePreviewBox}>
                                        <span className="flexCenter">
                                            <BoxIcon className={classNames(style.imagePlaceholderIcon, 'colorIconDefault')} />
                                        </span>
                                    </div>
                                    <div className={style.uploadInstructionsContainer}>
                                        <span className="textSemiBold">Selecione um arquivo JPG ou PNG do seu dispositivo</span>
                                        <span className={classNames(style.imageUploadButton, 'text')}>Escolher imagem</span>
                                    </div>
                                </div>
                            </div>

                            <div className={style.formSection}>
                                <div className={style.formFieldGroup}>
                                    <label className="textSemiBold">Nome*</label>
                                    <input
                                        type="text"
                                        className={style.textInput}
                                        placeholder="Digite"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>

                                <div className={style.formFieldGroup}>
                                    <label className="textSemiBold">Email*</label>
                                    <input
                                        type="text"
                                        className={style.textInput}
                                        placeholder="Digite"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Código de barras e Ativo */}
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Telefone</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                />
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Data de nascimento</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={dateOfBirth}
                                    onChange={(e) => setDateOfBirth(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">CPF</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={cpf}
                                    onChange={(e) => setCpf(e.target.value)}
                                />
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">RG</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={rg}
                                    onChange={(e) => setRg(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Sexo</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                />
                            </div>

                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Ativo</label>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input type="checkbox" checked={isChecked.user_active} onChange={() => handleToggle('user_active')} />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Estoque */}
                    <div className={style.notificationSection}>
                        <label className="textBoldTitle">Notificações</label>
                        <div className={style.notificationformRowLayout}>
                            <div className={style.formFieldGroupNotifications}>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input type="checkbox" checked={isChecked.notify_email} onChange={() => handleToggle('notify_email')} />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                                <label className="textSemiBold">E-mail</label>
                            </div>
                            <div className={style.formFieldGroupNotifications}>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input type="checkbox" checked={isChecked.notify_sms} onChange={() => handleToggle('notify_sms')} />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                                <label className="textSemiBold">SMS</label>
                            </div>
                            <div className={style.formFieldGroupNotifications}>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input type="checkbox" checked={isChecked.notify_whatsapp} onChange={() => handleToggle('notify_whatsapp')} />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                                <label className="textSemiBold">WhatsApp</label>
                            </div>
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
